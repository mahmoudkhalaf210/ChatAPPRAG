import { Component, Input, Output, EventEmitter, ViewChild, ElementRef, AfterViewChecked } from '@angular/core';
import { ChatMessage } from '../../../models/chat';

@Component({
  selector: 'app-chat-message-list',
  templateUrl: './chat-message-list.html',
  styleUrls: ['./chat-message-list.css'],
  standalone: false
})
export class ChatMessageList implements AfterViewChecked {
  @Input() messages: ChatMessage[] = [];
  @Input() isLoading: boolean = false;
  @Output() suggestionClick = new EventEmitter<string>();

  @ViewChild('scrollContainer') private scrollContainer!: ElementRef;

  ngAfterViewChecked() {
    this.scrollToBottom();
  }

  scrollToBottom(): void {
    try {
      setTimeout(() => {
        this.scrollContainer.nativeElement.scrollTop = this.scrollContainer.nativeElement.scrollHeight;
      }, 0);
    } catch (err) { }
  }

  onSuggestionClick(text: string) {
    this.suggestionClick.emit(text);
  }
}
