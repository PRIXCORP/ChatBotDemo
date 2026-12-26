import { afterRenderEffect, Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ChatBot } from './ChatBot/chat-bot';
import { FormsModule } from '@angular/forms';

interface Message {
  sender: 'user' | 'bot';
  text: string;
}

@Component({
  imports: [FormsModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {


  private bot = inject(ChatBot);
  private chatBox = viewChild.required<ElementRef<HTMLDivElement>>('chatBox');

  draft = signal('');
  typing = signal(false);
  messages = signal<Message[]>([
    { sender: 'bot', text: 'Hi! I’m your assistant. Type “help” to see what I can do.' },
  ]);

  constructor() {
    // Scroll to the newest message
    afterRenderEffect(() => {
      this.messages();
      this.typing();
      const el = this.chatBox().nativeElement;
      el.scrollTop = el.scrollHeight;
    });
  }

  send() {
    const text = this.draft().trim();
    if (!text || this.typing()) return;

    this.messages.update(list => [...list, { sender: 'user', text }]);
    this.draft.set('');
    this.typing.set(true);

    setTimeout(() => {
      const reply = this.bot.getReply(text);
      this.messages.update(list => [...list, { sender: 'bot', text: reply }]);
      this.typing.set(false);
    }, 800);
  }
  reset() {
    this.messages.update(list => [{ sender: 'bot', text: 'Hi! I’m your assistant. Type “help” to see what I can do.' }]);
  }
}
