using FbaDashboard.Api.Models;
using FbaDashboard.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace FbaDashboard.Api.Controllers;

[ApiController]
[Route("api/history")]
public class HistoryController : ControllerBase
{
    private readonly IHistoryService _historyService;
    private readonly ILogger<HistoryController> _logger;

    public HistoryController(IHistoryService historyService, ILogger<HistoryController> logger)
    {
        _historyService = historyService;
        _logger = logger;
    }

    [HttpGet]
    public async Task<IActionResult> GetHistory(
        [FromQuery] string? company,
        [FromQuery] string? brand)
    {
        try
        {
            var history = await _historyService.GetHistoryAsync(company, brand);
            return Ok(history);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error fetching history");
            return StatusCode(500, new { error = "Failed to fetch history", detail = ex.Message });
        }
    }

    [HttpPost]
    public async Task<IActionResult> CreateHistory([FromBody] HistoryEntry entry)
    {
        try
        {
            var created = await _historyService.CreateHistoryEntryAsync(entry);
            return CreatedAtAction(nameof(GetHistory), new { id = created.Id }, created);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error creating history entry");
            return StatusCode(500, new { error = "Failed to create history entry", detail = ex.Message });
        }
    }
}
