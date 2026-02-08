import { Component, Input } from '@angular/core';
import { ChatMessage, ChatRole } from '../../../models/chat';

@Component({
  selector: 'app-chat-message-item',
  templateUrl: './chat-message-item.html',
  styleUrls: ['./chat-message-item.css'],
  standalone: false
})
export class ChatMessageItem {
  @Input() message!: ChatMessage;
  @Input() inProgress: boolean = false;

  get isUser() {
    return this.message.role === ChatRole.User;
  }

  get isAssistant() {
    return this.message.role === ChatRole.Assistant;
  }
}
