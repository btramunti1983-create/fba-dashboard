using System.Text.Json.Serialization;

namespace FbaDashboard.Api.Models;

public class ShipmentItem
{
    [JsonPropertyName("asin")]
    public string Asin { get; set; } = "";

    [JsonPropertyName("name")]
    public string Name { get; set; } = "";

    [JsonPropertyName("sku")]
    public string Sku { get; set; } = "";

    [JsonPropertyName("quantityShipped")]
    public int QuantityShipped { get; set; }

    [JsonPropertyName("quantityReceived")]
    public int QuantityReceived { get; set; }

    [JsonPropertyName("status")]
    public string Status { get; set; } = "";
}
