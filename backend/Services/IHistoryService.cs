using FbaDashboard.Api.Models;

namespace FbaDashboard.Api.Services;

public interface IHistoryService
{
    Task<List<HistoryEntry>> GetHistoryAsync(string? company, string? brand);
    Task<HistoryEntry> CreateHistoryEntryAsync(HistoryEntry entry);
}
