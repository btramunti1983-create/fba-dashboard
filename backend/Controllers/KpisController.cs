using FbaDashboard.Api.Models;
using FbaDashboard.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace FbaDashboard.Api.Controllers;

[ApiController]
[Route("api/kpis")]
public class KpisController : ControllerBase
{
    private readonly IProductService _productService;
    private readonly ILogger<KpisController> _logger;

    public KpisController(IProductService productService, ILogger<KpisController> logger)
    {
        _productService = productService;
        _logger = logger;
    }

    [HttpGet]
    public async Task<IActionResult> GetKpis(
        [FromQuery] string? company,
        [FromQuery] string? brand,
        [FromQuery] int period = 7)
    {
        try
        {
            var products = await _productService.GetProductsAsync(company, brand, period);

            if (products.Count == 0)
            {
                return Ok(new KpiResponse());
            }

            var total = products.Count;
            var inStockProducts = products.Where(p => p.Available > 0).ToList();
            var outOfStockProducts = products.Where(p => p.Available == 0).ToList();
            var activeProducts = products.Where(p => p.Status.Equals("active", StringComparison.OrdinalIgnoreCase)).ToList();
            var inactiveProducts = products.Where(p => !p.Status.Equals("active", StringComparison.OrdinalIgnoreCase)).ToList();

            var inStockRate = total > 0
                ? (double)inStockProducts.Count / total * 100.0
                : 0.0;

            var prime2DayEligible = products.Where(p =>
                p.Available > 0 &&
                p.DaysOnHand <= 2 &&
                p.Status.Equals("active", StringComparison.OrdinalIgnoreCase)).ToList();
            var prime2DayRate = total > 0
                ? (double)prime2DayEligible.Count / total * 100.0
                : 0.0;

            var atRisk = products.Count(p =>
                p.Available > 0 &&
                p.DaysOnHand > 0 &&
                p.DaysOnHand < 7);

            var totalUnits = products.Sum(p => p.TotalUnits);

            var avgDaysOnHand = inStockProducts.Count > 0
                ? inStockProducts.Average(p => p.DaysOnHand)
                : 0.0;

            var snsCommitted = products.Sum(p => p.SnsCommitted30d);

            Func<Product, double> getAvgDaily = period switch
            {
                14 => p => p.AvgDaily14d,
                30 => p => p.AvgDaily30d,
                _ => p => p.AvgDaily7d
            };

            var estOosRevenueLoss = outOfStockProducts
                .Where(p => getAvgDaily(p) > 0)
                .Sum(p => getAvgDaily(p) * 30.0 * 15.0);

            var estNonPrimeLoss = inStockProducts
                .Where(p => p.DaysOnHand > 2)
                .Sum(p => getAvgDaily(p) * 30.0 * 2.50);

            var response = new KpiResponse
            {
                InStockRate = Math.Round(inStockRate, 2),
                Prime2DayRate = Math.Round(prime2DayRate, 2),
                TotalAsins = total,
                ActiveAsins = activeProducts.Count,
                InactiveAsins = inactiveProducts.Count,
                OutOfStock = outOfStockProducts.Count,
                AtRisk = atRisk,
                TotalUnits = totalUnits,
                AvgDaysOnHand = Math.Round(avgDaysOnHand, 1),
                SnsCommitted = snsCommitted,
                EstOosRevenueLoss = Math.Round(estOosRevenueLoss, 2),
                EstNonPrimeLoss = Math.Round(estNonPrimeLoss, 2)
            };

            return Ok(response);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error computing KPIs");
            return StatusCode(500, new { error = "Failed to compute KPIs", detail = ex.Message });
        }
    }
}
