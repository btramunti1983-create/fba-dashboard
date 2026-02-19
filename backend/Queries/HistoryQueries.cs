namespace FbaDashboard.Api.Queries;

public static class HistoryQueries
{
    public static string GetAll(string? company, string? brand)
    {
        var where = new List<string>();
        if (!string.IsNullOrEmpty(company)) where.Add($"company = '{EscapeSql(company)}'");
        if (!string.IsNullOrEmpty(brand)) where.Add($"brand = '{EscapeSql(brand)}'");
        var whereClause = where.Count > 0 ? "WHERE " + string.Join(" AND ", where) : "";
        return $@"SELECT id, date, action, domain, decision, status, score, projected_impact
            FROM inventory_actions {whereClause}
            ORDER BY date DESC";
    }

    private static string EscapeSql(string value) =>
        value.Replace("'", "''");
}
