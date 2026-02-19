using System.Globalization;
using System.Text;
using FbaDashboard.Api.Models;
using FbaDashboard.Api.Queries;

namespace FbaDashboard.Api.Services;

public class ProductService : IProductService
{
    private readonly IAthenaQueryService _athenaQueryService;
    private readonly ILogger<ProductService> _logger;

    public ProductService(IAthenaQueryService athenaQueryService, ILogger<ProductService> logger)
    {
        _athenaQueryService = athenaQueryService;
        _logger = logger;
    }

    public async Task<List<Product>> GetProductsAsync(string? company, string? brand, int period)
    {
        var sql = ProductQueries.GetAll(company, brand, period);
        return await _athenaQueryService.ExecuteQueryAsync(sql, MapProduct);
    }

    public async Task<Product?> GetProductByAsinAsync(string asin)
    {
        var sql = ProductQueries.GetByAsin(asin);
        var results = await _athenaQueryService.ExecuteQueryAsync(sql, MapProduct);
        return results.FirstOrDefault();
    }

    public async Task<List<ChartDataPoint>> GetChartDataAsync(string asin, int days)
    {
        var sql = ProductQueries.GetChartData(asin, days);
        return await _athenaQueryService.ExecuteQueryAsync(sql, MapChartDataPoint);
    }

    public async Task<byte[]> ExportCsvAsync(string? company, string? brand, int period)
    {
        var products = await GetProductsAsync(company, brand, period);
        var sb = new StringBuilder();

        sb.AppendLine("ASIN,SKU,Company,Brand,Name,Status,SNS Committed 30d," +
            "Avg Daily 7d,Avg Daily 14d,Avg Daily 30d,Prev Period Daily," +
            "Total Units,Available,FC Transfer,Inbound,Processing," +
            "Days On Hand,OOS Consecutive Days,Shipment ID");

        foreach (var p in products)
        {
            sb.AppendLine(string.Join(",",
                EscapeCsvField(p.Asin),
                EscapeCsvField(p.Sku),
                EscapeCsvField(p.Company),
                EscapeCsvField(p.Brand),
                EscapeCsvField(p.Name),
                EscapeCsvField(p.Status),
                p.SnsCommitted30d.ToString(CultureInfo.InvariantCulture),
                p.AvgDaily7d.ToString("F2", CultureInfo.InvariantCulture),
                p.AvgDaily14d.ToString("F2", CultureInfo.InvariantCulture),
                p.AvgDaily30d.ToString("F2", CultureInfo.InvariantCulture),
                p.PrevPeriodDaily.ToString("F2", CultureInfo.InvariantCulture),
                p.TotalUnits.ToString(CultureInfo.InvariantCulture),
                p.Available.ToString(CultureInfo.InvariantCulture),
                p.FcTransfer.ToString(CultureInfo.InvariantCulture),
                p.Inbound.ToString(CultureInfo.InvariantCulture),
                p.Processing.ToString(CultureInfo.InvariantCulture),
                p.DaysOnHand.ToString("F1", CultureInfo.InvariantCulture),
                p.OosConsecutiveDays.ToString(CultureInfo.InvariantCulture),
                EscapeCsvField(p.ShipmentId)));
        }

        return Encoding.UTF8.GetBytes(sb.ToString());
    }

    private static Product MapProduct(List<string> row)
    {
        return new Product
        {
            Asin = GetString(row, 0),
            Sku = GetString(row, 1),
            Company = GetString(row, 2),
            Brand = GetString(row, 3),
            Name = GetString(row, 4),
            ImageUrl = GetString(row, 5),
            Status = GetString(row, 6),
            SnsCommitted30d = GetInt(row, 7),
            AvgDaily7d = GetDouble(row, 8),
            AvgDaily14d = GetDouble(row, 9),
            AvgDaily30d = GetDouble(row, 10),
            PrevPeriodDaily = GetDouble(row, 11),
            TotalUnits = GetInt(row, 12),
            Available = GetInt(row, 13),
            FcTransfer = GetInt(row, 14),
            Inbound = GetInt(row, 15),
            Processing = GetInt(row, 16),
            DaysOnHand = GetDouble(row, 17),
            OosConsecutiveDays = GetInt(row, 18),
            ShipmentId = GetString(row, 19)
        };
    }

    private static ChartDataPoint MapChartDataPoint(List<string> row)
    {
        return new ChartDataPoint
        {
            Date = GetString(row, 0),
            Inventory = GetInt(row, 1),
            DailySales = GetDouble(row, 2)
        };
    }

    private static string GetString(List<string> row, int index) =>
        index < row.Count ? row[index] ?? "" : "";

    private static int GetInt(List<string> row, int index)
    {
        if (index >= row.Count) return 0;
        return int.TryParse(row[index], NumberStyles.Any, CultureInfo.InvariantCulture, out var val) ? val : 0;
    }

    private static double GetDouble(List<string> row, int index)
    {
        if (index >= row.Count) return 0.0;
        return double.TryParse(row[index], NumberStyles.Any, CultureInfo.InvariantCulture, out var val) ? val : 0.0;
    }

    private static string EscapeCsvField(string field)
    {
        if (field.Contains(',') || field.Contains('"') || field.Contains('\n') || field.Contains('\r'))
        {
            return $"\"{field.Replace("\"", "\"\"")}\"";
        }
        return field;
    }
}
