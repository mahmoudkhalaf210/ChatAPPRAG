import { Component, ChangeDetectorRef } from '@angular/core';
import { ChatService } from '../../services/chat';
import { ChatMessage, ChatRole } from '../../models/chat';

@Component({
  selector: 'app-chat',
  templateUrl: './chat.html',
  styleUrls: ['./chat.css'],
  standalone: false
})
export class Chat {
  messages: ChatMessage[] = [];
  isLoading: boolean = false;

  constructor(private chatService: ChatService, private cdr: ChangeDetectorRef) {}

  onSendMessage(text: string) {
    if (!text.trim()) return;

    // Add user message
    this.messages.push({
      role: ChatRole.User,
      content: text
    });

    this.isLoading = true;

    // Add placeholder assistant message
    const assistantMessage: ChatMessage = {
      role: ChatRole.Assistant,
      content: '',
      isStreaming: true
    };
    this.messages.push(assistantMessage);

    this.chatService.sendMessage(text).subscribe({
      next: (response) => {
        console.log('API Response:', response);
        console.log('API Response:', response.answer);

        // Update assistant message with new object reference to trigger change detection
        const updatedMessage: ChatMessage = {
          ...assistantMessage,
          content: response.answer,
          citations: response.citations,
          isStreaming: false
        };
        
        // Find and replace the message in the array
        const index = this.messages.indexOf(assistantMessage);
        if (index !== -1) {
          this.messages[index] = updatedMessage;
          // Force array reference change to trigger change detection in child components
          this.messages = [...this.messages];
        }
        
        this.isLoading = false;
        this.cdr.detectChanges(); // Manually trigger change detection
      },
      error: (err) => {
        console.error(err);
        const updatedMessage: ChatMessage = {
          ...assistantMessage,
          content: 'Sorry, something went wrong.',
          isStreaming: false
        };
        
        const index = this.messages.indexOf(assistantMessage);
        if (index !== -1) {
          this.messages[index] = updatedMessage;
          // Force array reference change
          this.messages = [...this.messages];
        }
        
        this.isLoading = false;
        this.cdr.detectChanges(); // Manually trigger change detection
      }
    });
  }

  onNewChat() {
    this.messages = [];
  }
}
