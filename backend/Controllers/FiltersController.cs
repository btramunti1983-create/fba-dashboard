using FbaDashboard.Api.Models;
using FbaDashboard.Api.Queries;
using FbaDashboard.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace FbaDashboard.Api.Controllers;

[ApiController]
[Route("api/filters")]
public class FiltersController : ControllerBase
{
    private readonly IAthenaQueryService _athenaQueryService;
    private readonly ILogger<FiltersController> _logger;

    public FiltersController(IAthenaQueryService athenaQueryService, ILogger<FiltersController> logger)
    {
        _athenaQueryService = athenaQueryService;
        _logger = logger;
    }

    [HttpGet]
    public async Task<IActionResult> GetFilters()
    {
        try
        {
            var sql = ProductQueries.GetDistinctCompaniesAndBrands();
            var rows = await _athenaQueryService.ExecuteQueryAsync(sql, row => new
            {
                Company = row.Count > 0 ? row[0] ?? "" : "",
                Brand = row.Count > 1 ? row[1] ?? "" : ""
            });

            var companies = rows
                .Select(r => r.Company)
                .Where(c => !string.IsNullOrEmpty(c))
                .Distinct()
                .OrderBy(c => c)
                .ToList();

            var brandMap = new Dictionary<string, List<string>>();
            foreach (var row in rows)
            {
                if (string.IsNullOrEmpty(row.Company) || string.IsNullOrEmpty(row.Brand))
                    continue;

                if (!brandMap.ContainsKey(row.Company))
                {
                    brandMap[row.Company] = new List<string>();
                }

                if (!brandMap[row.Company].Contains(row.Brand))
                {
                    brandMap[row.Company].Add(row.Brand);
                }
            }

            foreach (var key in brandMap.Keys)
            {
                brandMap[key].Sort();
            }

            var response = new FilterResponse
            {
                Companies = companies,
                BrandMap = brandMap
            };

            return Ok(response);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error fetching filters");
            return StatusCode(500, new { error = "Failed to fetch filters", detail = ex.Message });
        }
    }
}
