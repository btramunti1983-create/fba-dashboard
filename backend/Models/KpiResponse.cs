using System.Text.Json.Serialization;

namespace FbaDashboard.Api.Models;

public class KpiResponse
{
    [JsonPropertyName("inStockRate")]
    public double InStockRate { get; set; }

    [JsonPropertyName("prime2DayRate")]
    public double Prime2DayRate { get; set; }

    [JsonPropertyName("totalAsins")]
    public int TotalAsins { get; set; }

    [JsonPropertyName("activeAsins")]
    public int ActiveAsins { get; set; }

    [JsonPropertyName("inactiveAsins")]
    public int InactiveAsins { get; set; }

    [JsonPropertyName("outOfStock")]
    public int OutOfStock { get; set; }

    [JsonPropertyName("atRisk")]
    public int AtRisk { get; set; }

    [JsonPropertyName("totalUnits")]
    public int TotalUnits { get; set; }

    [JsonPropertyName("avgDaysOnHand")]
    public double AvgDaysOnHand { get; set; }

    [JsonPropertyName("snsCommitted")]
    public int SnsCommitted { get; set; }

    [JsonPropertyName("estOosRevenueLoss")]
    public double EstOosRevenueLoss { get; set; }

    [JsonPropertyName("estNonPrimeLoss")]
    public double EstNonPrimeLoss { get; set; }
}
