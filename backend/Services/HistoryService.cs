using System.Globalization;
using FbaDashboard.Api.Models;
using FbaDashboard.Api.Queries;

namespace FbaDashboard.Api.Services;

public class HistoryService : IHistoryService
{
    private readonly IAthenaQueryService _athenaQueryService;
    private readonly ILogger<HistoryService> _logger;
    private readonly List<HistoryEntry> _pendingEntries = new();

    public HistoryService(IAthenaQueryService athenaQueryService, ILogger<HistoryService> logger)
    {
        _athenaQueryService = athenaQueryService;
        _logger = logger;
    }

    public async Task<List<HistoryEntry>> GetHistoryAsync(string? company, string? brand)
    {
        var sql = HistoryQueries.GetAll(company, brand);
        var entries = await _athenaQueryService.ExecuteQueryAsync(sql, MapHistoryEntry);
        return entries;
    }

    public Task<HistoryEntry> CreateHistoryEntryAsync(HistoryEntry entry)
    {
        if (string.IsNullOrEmpty(entry.Id))
        {
            entry.Id = Guid.NewGuid().ToString("N");
        }

        if (string.IsNullOrEmpty(entry.Date))
        {
            entry.Date = DateTime.UtcNow.ToString("yyyy-MM-dd HH:mm:ss", CultureInfo.InvariantCulture);
        }

        if (string.IsNullOrEmpty(entry.Status))
        {
            entry.Status = "pending";
        }

        _pendingEntries.Add(entry);
        _logger.LogInformation("Created history entry {Id}: {Action} - {Decision}", entry.Id, entry.Action, entry.Decision);

        return Task.FromResult(entry);
    }

    private static HistoryEntry MapHistoryEntry(List<string> row)
    {
        return new HistoryEntry
        {
            Id = GetString(row, 0),
            Date = GetString(row, 1),
            Action = GetString(row, 2),
            Domain = GetString(row, 3),
            Decision = GetString(row, 4),
            Status = GetString(row, 5),
            Score = GetInt(row, 6),
            ProjectedImpact = GetString(row, 7)
        };
    }

    private static string GetString(List<string> row, int index) =>
        index < row.Count ? row[index] ?? "" : "";

    private static int GetInt(List<string> row, int index)
    {
        if (index >= row.Count) return 0;
        return int.TryParse(row[index], NumberStyles.Any, CultureInfo.InvariantCulture, out var val) ? val : 0;
    }
}
