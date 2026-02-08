using ChatApp_RAG.Services;
using ChatApp_RAG.Services.Ingestion;
using ChatAPP_RAG_API.Services;
using Microsoft.Extensions.AI;
using OpenAI;
using System.ClientModel;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddCors();


// ================== AI CONFIG ==================

var token = builder.Configuration.GetValue<string>("GitHubModels")
    ?? throw new InvalidOperationException("Missing GitHubModels");

var credential = new ApiKeyCredential(token);

var openAIOptions = new OpenAIClientOptions()
{
    Endpoint = new Uri("https://models.inference.ai.azure.com")
};

var openAIClient = new OpenAIClient(credential, openAIOptions);

var chatClient = openAIClient
    .GetChatClient("gpt-4o-mini")
    .AsIChatClient();

var embeddingGenerator = openAIClient
    .GetEmbeddingClient("text-embedding-3-small")
    .AsIEmbeddingGenerator();


// ================== VECTOR STORE (SQLite) ==================

var vectorStorePath = Path.Combine(AppContext.BaseDirectory, "vector-store.db");
var connectionString = $"Data Source={vectorStorePath}";

builder.Services.AddSqliteCollection<string, IngestedChunk>(
    "data-chatapp_rag-chunks",
    connectionString);

builder.Services.AddSqliteCollection<string, IngestedDocument>(
    "data-chatapp_rag-documents",
    connectionString);


// ================== SERVICES ==================

builder.Services.AddScoped<DataIngestor>();
builder.Services.AddSingleton<SemanticSearch>();

builder.Services.AddControllers();

builder.Services
    .AddChatClient(chatClient)
    .UseFunctionInvocation()
    .UseLogging();

builder.Services.AddEmbeddingGenerator(embeddingGenerator);


// ================== BUILD APP ==================

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseCors(policy => policy.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader());

// ================== RAG INGESTION ON STARTUP ==================

await DataIngestor.IngestDataAsync(
    app.Services,
    new PDFDirectorySource(Path.Combine(builder.Environment.ContentRootPath, "Data"))
);


// ================== CHAT ENDPOINT ==================

app.MapControllers();


// ================== RUN ==================

app.Run();
