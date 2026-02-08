# GenAI RAG Chat Application

This project is a Retrieval-Augmented Generation (RAG) chat application that uses GitHub Models (OpenAI) and a local SQLite vector store. It consists of a .NET Web API backend and an Angular frontend.

## Prerequisites

- [.NET 9.0 SDK](https://dotnet.microsoft.com/download/dotnet/9.0) (or later)
- [Node.js](https://nodejs.org/) (v18 or later)
- [Angular CLI](https://angular.io/cli) (`npm install -g @angular/cli`)

## 🔑 Important: Configuration

To use the GitHub Models, you **must** provide a valid GitHub Personal Access Token (PAT).

**Do not commit your token to the repository.** Use .NET User Secrets or Environment Variables.

### Option 1: .NET User Secrets (Recommended for Development)

Run the following command in the `ChatAPP_RAG_API` directory:

```bash
cd ChatAPP_RAG_API/ChatAPP_RAG_API
dotnet user-secrets init
dotnet user-secrets set "GitHubModels" "YOUR_GITHUB_TOKEN_HERE"
```

### Option 2: Environment Variable

Set an environment variable named `GitHubModels` with your token value.

## 🚀 Getting Started

### 1. Backend (API)

Navigate to the API project directory:

```bash
cd ChatAPP_RAG_API/ChatAPP_RAG_API
```

Restore dependencies and run the application:

```bash
dotnet restore
dotnet run
```

The API will start at `https://localhost:7062` (Swagger UI: `https://localhost:7062/swagger`).

### 2. Frontend (Angular)

Navigate to the Angular project directory:

```bash
cd ChatApp_Angular
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
ng serve
```

Open your browser and navigate to `http://localhost:4200`.

## 📂 Project Structure

- **ChatAPP_RAG_API**: .NET Web API handling chat logic, vector embeddings, and retrieval.
- **ChatApp_Angular**: Angular frontend for the chat interface.

## 📝 Notes

- The application uses a local SQLite database (`vector-store.db`) for storing document embeddings.
- Ensure the API is running before starting the Angular app to avoid connection errors.
