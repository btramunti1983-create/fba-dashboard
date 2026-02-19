using System.Globalization;
using FbaDashboard.Api.Models;
using FbaDashboard.Api.Queries;

namespace FbaDashboard.Api.Services;

public class ShipmentService : IShipmentService
{
    private readonly IAthenaQueryService _athenaQueryService;
    private readonly ILogger<ShipmentService> _logger;

    public ShipmentService(IAthenaQueryService athenaQueryService, ILogger<ShipmentService> logger)
    {
        _athenaQueryService = athenaQueryService;
        _logger = logger;
    }

    public async Task<List<Shipment>> GetShipmentsAsync(string? company)
    {
        var sql = ShipmentQueries.GetAll(company);
        var shipments = await _athenaQueryService.ExecuteQueryAsync(sql, MapShipment);

        foreach (var shipment in shipments)
        {
            var itemsSql = ShipmentQueries.GetItems(shipment.Id);
            var items = await _athenaQueryService.ExecuteQueryAsync(itemsSql, MapShipmentItem);
            shipment.Items = items;
        }

        return shipments;
    }

    public async Task<Shipment?> GetShipmentByIdAsync(string id)
    {
        var sql = ShipmentQueries.GetById(id);
        var shipments = await _athenaQueryService.ExecuteQueryAsync(sql, MapShipment);
        var shipment = shipments.FirstOrDefault();

        if (shipment is not null)
        {
            var itemsSql = ShipmentQueries.GetItems(shipment.Id);
            var items = await _athenaQueryService.ExecuteQueryAsync(itemsSql, MapShipmentItem);
            shipment.Items = items;
        }

        return shipment;
    }

    private static Shipment MapShipment(List<string> row)
    {
        return new Shipment
        {
            Id = GetString(row, 0),
            Name = GetString(row, 1),
            Company = GetString(row, 2),
            Status = GetString(row, 3),
            CreatedDate = GetString(row, 4),
            UpdatedDate = GetString(row, 5),
            Eta = GetString(row, 6),
            FulfillmentCenter = GetString(row, 7),
            Carrier = GetString(row, 8),
            TrackingNumber = GetString(row, 9),
            TotalUnits = GetInt(row, 10),
            ReceivedUnits = GetInt(row, 11)
        };
    }

    private static ShipmentItem MapShipmentItem(List<string> row)
    {
        return new ShipmentItem
        {
            Asin = GetString(row, 0),
            Name = GetString(row, 1),
            Sku = GetString(row, 2),
            QuantityShipped = GetInt(row, 3),
            QuantityReceived = GetInt(row, 4),
            Status = GetString(row, 5)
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
