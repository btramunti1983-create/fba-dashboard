namespace FbaDashboard.Api.Queries;

public static class ProductQueries
{
    public static string GetAll(string? company, string? brand, int period)
    {
        var where = new List<string>();
        if (!string.IsNullOrEmpty(company)) where.Add($"company = '{EscapeSql(company)}'");
        if (!string.IsNullOrEmpty(brand)) where.Add($"brand = '{EscapeSql(brand)}'");
        var whereClause = where.Count > 0 ? "WHERE " + string.Join(" AND ", where) : "";

        return $@"SELECT asin, sku, company, brand, name, image_url, status,
            sns_committed_30d, avg_daily_7d, avg_daily_14d, avg_daily_30d, prev_period_daily,
            total_units, available, fc_transfer, inbound, processing,
            days_on_hand, oos_consecutive_days, shipment_id
            FROM fba_inventory {whereClause}
            ORDER BY days_on_hand ASC";
    }

    public static string GetByAsin(string asin) =>
        $"SELECT asin, sku, company, brand, name, image_url, status, " +
        "sns_committed_30d, avg_daily_7d, avg_daily_14d, avg_daily_30d, prev_period_daily, " +
        "total_units, available, fc_transfer, inbound, processing, " +
        $"days_on_hand, oos_consecutive_days, shipment_id FROM fba_inventory WHERE asin = '{EscapeSql(asin)}' LIMIT 1";

    public static string GetChartData(string asin, int days) =>
        $@"SELECT date, inventory_units, daily_sales
           FROM inventory_daily
           WHERE asin = '{EscapeSql(asin)}' AND date >= date_add('day', -{days}, current_date)
           ORDER BY date ASC";

    public static string GetDistinctCompaniesAndBrands() =>
        "SELECT DISTINCT company, brand FROM fba_inventory ORDER BY company, brand";

    private static string EscapeSql(string value) =>
        value.Replace("'", "''");
}
