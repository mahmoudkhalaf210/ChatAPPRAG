using ChatAPP_RAG_API.Services;
using ChatAPP_RAG_API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.AI;

namespace ChatAPP_RAG_API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ChatController : ControllerBase
{
    private readonly SemanticSearch _search;
    private readonly IChatClient _chat;

    public ChatController(SemanticSearch search, IChatClient chat)
    {
        _search = search;
        _chat = chat;
    }

    [HttpPost]
    public async Task<IActionResult> Chat([FromBody] ChatApiRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Question))
            return BadRequest("Question is required.");

        // 1️⃣ Semantic search
        var chunks = await _search.SearchAsync(request.Question, null, 5);

        // 2️⃣ Build context
        var context = string.Join("\n\n", chunks.Select(c => c.Text));

        // 3️⃣ Prompt
        var prompt = $"""
        Answer the question using ONLY the context below.
        If the answer is not in the context, say you don't know.

        Context:
        {context}

        Question:
        {request.Question}
        """;

        // 4️⃣ AI response
        var response = await _chat.GetResponseAsync(prompt);

        // 5️⃣ Return result
        return Ok(new ChatApiResponse
        {
            Answer = response.ToString(),
            Citations = chunks.Select(c => c.DocumentId).Distinct().ToList()
        });
    }
}
