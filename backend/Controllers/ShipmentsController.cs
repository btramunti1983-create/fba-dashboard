using FbaDashboard.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace FbaDashboard.Api.Controllers;

[ApiController]
[Route("api/shipments")]
public class ShipmentsController : ControllerBase
{
    private readonly IShipmentService _shipmentService;
    private readonly ILogger<ShipmentsController> _logger;

    public ShipmentsController(IShipmentService shipmentService, ILogger<ShipmentsController> logger)
    {
        _shipmentService = shipmentService;
        _logger = logger;
    }

    [HttpGet]
    public async Task<IActionResult> GetShipments([FromQuery] string? company)
    {
        try
        {
            var shipments = await _shipmentService.GetShipmentsAsync(company);
            return Ok(shipments);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error fetching shipments");
            return StatusCode(500, new { error = "Failed to fetch shipments", detail = ex.Message });
        }
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetShipment(string id)
    {
        try
        {
            var shipment = await _shipmentService.GetShipmentByIdAsync(id);
            if (shipment is null)
            {
                return NotFound(new { error = $"Shipment with ID '{id}' not found" });
            }
            return Ok(shipment);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error fetching shipment {Id}", id);
            return StatusCode(500, new { error = "Failed to fetch shipment", detail = ex.Message });
        }
    }
}
