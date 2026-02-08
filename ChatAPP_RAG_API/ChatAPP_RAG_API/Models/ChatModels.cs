namespace ChatAPP_RAG_API.Models;

public record ChatApiRequest(string Question);

public class ChatApiResponse
{
    public string Answer { get; set; } = string.Empty;
    public List<string> Citations { get; set; } = new();
}
