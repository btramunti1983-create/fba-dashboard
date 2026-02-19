using FbaDashboard.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace FbaDashboard.Api.Controllers;

[ApiController]
[Route("api/products")]
public class ProductsController : ControllerBase
{
    private readonly IProductService _productService;
    private readonly ILogger<ProductsController> _logger;

    public ProductsController(IProductService productService, ILogger<ProductsController> logger)
    {
        _productService = productService;
        _logger = logger;
    }

    [HttpGet]
    public async Task<IActionResult> GetProducts(
        [FromQuery] string? company,
        [FromQuery] string? brand,
        [FromQuery] int period = 7)
    {
        try
        {
            var products = await _productService.GetProductsAsync(company, brand, period);
            return Ok(products);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error fetching products");
            return StatusCode(500, new { error = "Failed to fetch products", detail = ex.Message });
        }
    }

    [HttpGet("{asin}")]
    public async Task<IActionResult> GetProduct(string asin)
    {
        try
        {
            var product = await _productService.GetProductByAsinAsync(asin);
            if (product is null)
            {
                return NotFound(new { error = $"Product with ASIN '{asin}' not found" });
            }
            return Ok(product);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error fetching product {Asin}", asin);
            return StatusCode(500, new { error = "Failed to fetch product", detail = ex.Message });
        }
    }

    [HttpGet("{asin}/chart-data")]
    public async Task<IActionResult> GetChartData(string asin, [FromQuery] int days = 30)
    {
        try
        {
            var chartData = await _productService.GetChartDataAsync(asin, days);
            return Ok(chartData);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error fetching chart data for {Asin}", asin);
            return StatusCode(500, new { error = "Failed to fetch chart data", detail = ex.Message });
        }
    }

    [HttpGet("export")]
    public async Task<IActionResult> ExportCsv(
        [FromQuery] string? company,
        [FromQuery] string? brand,
        [FromQuery] int period = 7)
    {
        try
        {
            var bytes = await _productService.ExportCsvAsync(company, brand, period);
            return File(bytes, "text/csv", "export.csv");
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error exporting CSV");
            return StatusCode(500, new { error = "Failed to export CSV", detail = ex.Message });
        }
    }
}
