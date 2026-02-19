using System.Text.Json.Serialization;

namespace FbaDashboard.Api.Models;

public class ChartDataPoint
{
    [JsonPropertyName("date")]
    public string Date { get; set; } = "";

    [JsonPropertyName("inventory")]
    public int Inventory { get; set; }

    [JsonPropertyName("dailySales")]
    public double DailySales { get; set; }
}
