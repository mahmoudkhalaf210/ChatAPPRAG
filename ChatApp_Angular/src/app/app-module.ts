import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { provideHttpClient } from '@angular/common/http';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Chat } from './components/chat/chat';
import { ChatHeader } from './components/chat/chat-header/chat-header';
import { ChatMessageList } from './components/chat/chat-message-list/chat-message-list';
import { ChatMessageItem } from './components/chat/chat-message-item/chat-message-item';
import { ChatInput } from './components/chat/chat-input/chat-input';

@NgModule({
  declarations: [
    App,
    Chat,
    ChatHeader,
    ChatMessageList,
    ChatMessageItem,
    ChatInput
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient()
  ],
  bootstrap: [App]
})
export class AppModule { }
