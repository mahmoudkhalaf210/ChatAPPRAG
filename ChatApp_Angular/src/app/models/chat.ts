export enum ChatRole {
  System = 'System',
  User = 'User',
  Assistant = 'Assistant'
}

export interface ChatMessage {
  role: ChatRole;
  content: string;
  citations?: string[];
  isStreaming?: boolean;
}

export interface ChatRequest {
  question: string;
}

export interface ChatResponse {
  answer: string;
  citations: string[];
}
