using System.Security.Cryptography;
using System.Text;
using Amazon;
using Amazon.Athena;
using Amazon.Athena.Model;
using Microsoft.Extensions.Caching.Memory;

namespace FbaDashboard.Api.Services;

public class AthenaQueryService : IAthenaQueryService
{
    private readonly IConfiguration _configuration;
    private readonly IMemoryCache _cache;
    private readonly ILogger<AthenaQueryService> _logger;
    private readonly AmazonAthenaClient _athenaClient;
    private readonly string _database;
    private readonly string _outputLocation;
    private readonly string _workGroup;
    private readonly int _cacheTtlMinutes;

    public AthenaQueryService(
        IConfiguration configuration,
        IMemoryCache cache,
        ILogger<AthenaQueryService> logger)
    {
        _configuration = configuration;
        _cache = cache;
        _logger = logger;

        var region = configuration["Athena:Region"] ?? "us-east-1";
        _database = configuration["Athena:Database"] ?? "fba_data";
        _outputLocation = configuration["Athena:OutputLocation"] ?? "s3://athena-results-bucket/output/";
        _workGroup = configuration["Athena:WorkGroup"] ?? "primary";
        _cacheTtlMinutes = int.Parse(configuration["Athena:CacheTtlMinutes"] ?? "5");

        _athenaClient = new AmazonAthenaClient(RegionEndpoint.GetBySystemName(region));
    }

    public async Task<List<T>> ExecuteQueryAsync<T>(string sql, Func<List<string>, T> rowMapper)
    {
        var cacheKey = ComputeCacheKey(sql);

        if (_cache.TryGetValue<List<T>>(cacheKey, out var cachedResult) && cachedResult is not null)
        {
            _logger.LogDebug("Cache hit for query: {CacheKey}", cacheKey);
            return cachedResult;
        }

        try
        {
            _logger.LogInformation("Executing Athena query: {Sql}", sql);

            var startRequest = new StartQueryExecutionRequest
            {
                QueryString = sql,
                QueryExecutionContext = new QueryExecutionContext
                {
                    Database = _database
                },
                ResultConfiguration = new ResultConfiguration
                {
                    OutputLocation = _outputLocation
                },
                WorkGroup = _workGroup
            };

            var startResponse = await _athenaClient.StartQueryExecutionAsync(startRequest);
            var queryExecutionId = startResponse.QueryExecutionId;

            _logger.LogInformation("Started Athena query execution: {QueryExecutionId}", queryExecutionId);

            var state = await WaitForQueryCompletionAsync(queryExecutionId);

            if (state != QueryExecutionState.SUCCEEDED)
            {
                _logger.LogError("Athena query failed with state: {State} for query: {Sql}", state, sql);
                throw new InvalidOperationException($"Athena query failed with state: {state}");
            }

            var results = await GetQueryResultsAsync(queryExecutionId, rowMapper);

            var cacheOptions = new MemoryCacheEntryOptions
            {
                AbsoluteExpirationRelativeToNow = TimeSpan.FromMinutes(_cacheTtlMinutes)
            };
            _cache.Set(cacheKey, results, cacheOptions);

            _logger.LogInformation("Query returned {Count} rows", results.Count);
            return results;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error executing Athena query: {Sql}", sql);
            throw;
        }
    }

    private async Task<QueryExecutionState> WaitForQueryCompletionAsync(string queryExecutionId)
    {
        var delayMs = 100;
        const int maxDelayMs = 30000;
        const int maxTotalMs = 300000;
        var totalWaited = 0;

        while (totalWaited < maxTotalMs)
        {
            var statusRequest = new GetQueryExecutionRequest
            {
                QueryExecutionId = queryExecutionId
            };

            var statusResponse = await _athenaClient.GetQueryExecutionAsync(statusRequest);
            var state = statusResponse.QueryExecution.Status.State;

            _logger.LogDebug("Query {Id} status: {State}", queryExecutionId, state);

            if (state == QueryExecutionState.SUCCEEDED ||
                state == QueryExecutionState.FAILED ||
                state == QueryExecutionState.CANCELLED)
            {
                if (state == QueryExecutionState.FAILED)
                {
                    var reason = statusResponse.QueryExecution.Status.StateChangeReason;
                    _logger.LogError("Query failed: {Reason}", reason);
                }
                return state;
            }

            await Task.Delay(delayMs);
            totalWaited += delayMs;
            delayMs = Math.Min(delayMs * 2, maxDelayMs);
        }

        _logger.LogError("Query {Id} timed out after {TotalMs}ms", queryExecutionId, maxTotalMs);
        throw new TimeoutException($"Athena query {queryExecutionId} timed out after {maxTotalMs}ms");
    }

    private async Task<List<T>> GetQueryResultsAsync<T>(string queryExecutionId, Func<List<string>, T> rowMapper)
    {
        var results = new List<T>();
        string? nextToken = null;
        var isFirstPage = true;

        do
        {
            var resultsRequest = new GetQueryResultsRequest
            {
                QueryExecutionId = queryExecutionId,
                NextToken = nextToken
            };

            var resultsResponse = await _athenaClient.GetQueryResultsAsync(resultsRequest);
            var rows = resultsResponse.ResultSet.Rows;

            var startIndex = isFirstPage ? 1 : 0;
            isFirstPage = false;

            for (var i = startIndex; i < rows.Count; i++)
            {
                var row = rows[i];
                var values = row.Data.Select(d => d.VarCharValue ?? "").ToList();

                try
                {
                    var mapped = rowMapper(values);
                    results.Add(mapped);
                }
                catch (Exception ex)
                {
                    _logger.LogWarning(ex, "Error mapping row {Index}: {Values}", i, string.Join(", ", values));
                }
            }

            nextToken = resultsResponse.NextToken;
        } while (!string.IsNullOrEmpty(nextToken));

        return results;
    }

    private static string ComputeCacheKey(string sql)
    {
        var hashBytes = MD5.HashData(Encoding.UTF8.GetBytes(sql));
        return $"athena_{Convert.ToHexString(hashBytes).ToLowerInvariant()}";
    }
}
