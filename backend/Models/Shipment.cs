using System.Text.Json.Serialization;

namespace FbaDashboard.Api.Models;

public class Shipment
{
    [JsonPropertyName("id")]
    public string Id { get; set; } = "";

    [JsonPropertyName("name")]
    public string Name { get; set; } = "";

    [JsonPropertyName("company")]
    public string Company { get; set; } = "";

    [JsonPropertyName("status")]
    public string Status { get; set; } = "";

    [JsonPropertyName("createdDate")]
    public string CreatedDate { get; set; } = "";

    [JsonPropertyName("updatedDate")]
    public string UpdatedDate { get; set; } = "";

    [JsonPropertyName("eta")]
    public string Eta { get; set; } = "";

    [JsonPropertyName("fulfillmentCenter")]
    public string FulfillmentCenter { get; set; } = "";

    [JsonPropertyName("carrier")]
    public string Carrier { get; set; } = "";

    [JsonPropertyName("trackingNumber")]
    public string TrackingNumber { get; set; } = "";

    [JsonPropertyName("totalUnits")]
    public int TotalUnits { get; set; }

    [JsonPropertyName("receivedUnits")]
    public int ReceivedUnits { get; set; }

    [JsonPropertyName("items")]
    public List<ShipmentItem> Items { get; set; } = new();
}
