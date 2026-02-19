namespace FbaDashboard.Api.Services;

public interface IAthenaQueryService
{
    Task<List<T>> ExecuteQueryAsync<T>(string sql, Func<List<string>, T> rowMapper);
}
