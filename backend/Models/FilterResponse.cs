using System.Text.Json.Serialization;

namespace FbaDashboard.Api.Models;

public class FilterResponse
{
    [JsonPropertyName("companies")]
    public List<string> Companies { get; set; } = new();

    [JsonPropertyName("brandMap")]
    public Dictionary<string, List<string>> BrandMap { get; set; } = new();
}
