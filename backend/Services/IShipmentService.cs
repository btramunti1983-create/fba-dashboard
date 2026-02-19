using FbaDashboard.Api.Models;

namespace FbaDashboard.Api.Services;

public interface IShipmentService
{
    Task<List<Shipment>> GetShipmentsAsync(string? company);
    Task<Shipment?> GetShipmentByIdAsync(string id);
}
