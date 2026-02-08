import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-chat-header',
  templateUrl: './chat-header.html',
  styleUrls: ['./chat-header.css'],
  standalone: false
})
export class ChatHeader {
  @Output() newChat = new EventEmitter<void>();

  onNewChat() {
    this.newChat.emit();
  }
}
