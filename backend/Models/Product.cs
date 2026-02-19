using System.Text.Json.Serialization;

namespace FbaDashboard.Api.Models;

public class Product
{
    [JsonPropertyName("asin")]
    public string Asin { get; set; } = "";

    [JsonPropertyName("sku")]
    public string Sku { get; set; } = "";

    [JsonPropertyName("company")]
    public string Company { get; set; } = "";

    [JsonPropertyName("brand")]
    public string Brand { get; set; } = "";

    [JsonPropertyName("name")]
    public string Name { get; set; } = "";

    [JsonPropertyName("imageUrl")]
    public string ImageUrl { get; set; } = "";

    [JsonPropertyName("status")]
    public string Status { get; set; } = "active";

    [JsonPropertyName("snsCommitted30d")]
    public int SnsCommitted30d { get; set; }

    [JsonPropertyName("avgDaily7d")]
    public double AvgDaily7d { get; set; }

    [JsonPropertyName("avgDaily14d")]
    public double AvgDaily14d { get; set; }

    [JsonPropertyName("avgDaily30d")]
    public double AvgDaily30d { get; set; }

    [JsonPropertyName("prevPeriodDaily")]
    public double PrevPeriodDaily { get; set; }

    [JsonPropertyName("totalUnits")]
    public int TotalUnits { get; set; }

    [JsonPropertyName("available")]
    public int Available { get; set; }

    [JsonPropertyName("fcTransfer")]
    public int FcTransfer { get; set; }

    [JsonPropertyName("inbound")]
    public int Inbound { get; set; }

    [JsonPropertyName("processing")]
    public int Processing { get; set; }

    [JsonPropertyName("daysOnHand")]
    public double DaysOnHand { get; set; }

    [JsonPropertyName("oosConsecutiveDays")]
    public int OosConsecutiveDays { get; set; }

    [JsonPropertyName("shipmentId")]
    public string ShipmentId { get; set; } = "";
}
