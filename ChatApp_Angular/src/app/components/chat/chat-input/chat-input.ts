import { Component, EventEmitter, Output, ViewChild, ElementRef } from '@angular/core';

@Component({
  selector: 'app-chat-input',
  templateUrl: './chat-input.html',
  styleUrls: ['./chat-input.css'],
  standalone: false
})
export class ChatInput {
  @Output() send = new EventEmitter<string>();
  messageText: string = '';

  @ViewChild('messageInput') messageInput!: ElementRef<HTMLTextAreaElement>;

  sendMessage() {
    if (this.messageText.trim().length > 0) {
      this.send.emit(this.messageText);
      this.messageText = '';
    }
  }

  onKeyDown(event: KeyboardEvent) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.sendMessage();
    }
  }
}
