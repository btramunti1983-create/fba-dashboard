namespace FbaDashboard.Api.Queries;

public static class ShipmentQueries
{
    public static string GetAll(string? company)
    {
        var where = !string.IsNullOrEmpty(company) ? $"WHERE s.company = '{EscapeSql(company)}'" : "";
        return $@"SELECT s.id, s.name, s.company, s.status, s.created_date, s.updated_date,
            s.eta, s.fulfillment_center, s.carrier, s.tracking_number,
            s.total_units, s.received_units
            FROM fba_shipments s {where}
            ORDER BY s.updated_date DESC";
    }

    public static string GetItems(string shipmentId) =>
        $@"SELECT asin, name, sku, quantity_shipped, quantity_received, status
           FROM fba_shipment_items WHERE shipment_id = '{EscapeSql(shipmentId)}'";

    public static string GetById(string id) =>
        $@"SELECT id, name, company, status, created_date, updated_date,
           eta, fulfillment_center, carrier, tracking_number,
           total_units, received_units
           FROM fba_shipments WHERE id = '{EscapeSql(id)}'";

    private static string EscapeSql(string value) =>
        value.Replace("'", "''");
}
