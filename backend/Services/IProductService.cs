using FbaDashboard.Api.Models;

namespace FbaDashboard.Api.Services;

public interface IProductService
{
    Task<List<Product>> GetProductsAsync(string? company, string? brand, int period);
    Task<Product?> GetProductByAsinAsync(string asin);
    Task<List<ChartDataPoint>> GetChartDataAsync(string asin, int days);
    Task<byte[]> ExportCsvAsync(string? company, string? brand, int period);
}
