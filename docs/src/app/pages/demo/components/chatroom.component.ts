import { Component, ViewChild } from '@angular/core';
import { VirtualListComponent } from 'public-api';
import { getSentences } from '../../../shared/utils';

interface ChatMessage {
  id: string;
  from: 'me' | 'them';
  name: string;
  text: string;
  time: string;
}

@Component({
  selector: 'demo-chatroom',
  template: `
    <section class="chat">
      <header class="chat-header flex a-i-c j-c-s">
        <div>
          <h3>Virtual chat room</h3>
          <p>{{ messages.length }} messages rendered by a virtual list</p>
        </div>
        <span class="status" [class.busy]="loadingHistory">
          {{ loadingHistory ? 'Loading…' : 'Online' }}
        </span>
      </header>

      <div #scroller class="chat-list">
        <div
          #virtualList
          virtual-list
          dataKey="id"
          [scroller]="scroller"
          [keeps]="20"
          [disabled]="true"
          [keepOffset]="true"
          class="chat-content"
          [(ngModel)]="messages"
          (onTop)="loadHistory()"
        >
          <ng-template #item let-message>
            <div class="chat-row" [class.mine]="message.from === 'me'">
              <div class="avatar">{{ message.name.charAt(0) }}</div>
              <div class="bubble">
                <div class="meta">
                  <span>{{ message.name }}</span>
                  <time>{{ message.time }}</time>
                </div>
                <p>{{ message.text }}</p>
              </div>
            </div>
          </ng-template>
        </div>

        <div class="history-hint">
          {{ loadingHistory ? 'Loading earlier messages…' : hint }}
        </div>
      </div>

      <form class="composer flex a-i-c" (ngSubmit)="send()">
        <input
          name="draft"
          [(ngModel)]="draft"
          placeholder="Type a message…"
          autocomplete="off"
        />
        <button type="submit" [disabled]="!draft.trim()">Send</button>
      </form>
    </section>
  `,
  styleUrls: ['../demo.component.less'],
})
export class DemoChatroomComponent {
  @ViewChild('virtualList') virtualList: VirtualListComponent<ChatMessage>;

  public messages: ChatMessage[] = [];
  public draft = '';
  public loadingHistory = false;

  private sequence = 0;
  private oldestMinutesAgo = 0;
  private readonly names = ['Alice', 'Ben', 'Carol', 'Dave', 'Erin'];

  constructor() {}

  ngOnInit() {
    this.oldestMinutesAgo = 80;
    this.messages = this.buildHistory(80, this.oldestMinutesAgo);
  }

  ngAfterViewInit() {
    this.scrollToBottomSoon();
  }

  public get hint() {
    return this.oldestMinutesAgo < 300
      ? 'Scroll up to load earlier messages'
      : 'Beginning of the conversation';
  }

  public loadHistory() {
    if (this.loadingHistory || this.oldestMinutesAgo >= 300) {
      return;
    }

    this.loadingHistory = true;

    setTimeout(() => {
      const nextOldest = this.oldestMinutesAgo + 20;
      const older = this.buildHistory(20, nextOldest);
      this.oldestMinutesAgo = nextOldest;
      this.messages = [...older, ...this.messages];
      this.loadingHistory = false;
    }, 500);
  }

  public send() {
    const text = this.draft.trim();
    if (!text) {
      return;
    }

    this.messages = [...this.messages, this.createMessage(text, 'me', 0)];
    this.draft = '';
    this.scrollToBottomSoon();

    setTimeout(() => {
      const reply = getSentences(1, 2);
      this.messages = [...this.messages, this.createMessage(reply, 'them', 0)];
      this.scrollToBottomSoon();
    }, 700);
  }

  private buildHistory(count: number, startMinutesAgo: number) {
    const result: ChatMessage[] = [];

    for (let i = 0; i < count; i++) {
      const from = (startMinutesAgo - i) % 4 === 0 ? 'me' : 'them';
      const text = getSentences(1, 3);
      result.push(this.createMessage(text, from, startMinutesAgo - i));
    }

    return result;
  }

  private createMessage(text: string, from: 'me' | 'them', minutesAgo: number): ChatMessage {
    const time = new Date(Date.now() - minutesAgo * 60000).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });

    return {
      id: `chat-${this.sequence++}`,
      from,
      name: from === 'me' ? 'Me' : this.names[this.sequence % this.names.length],
      text,
      time,
    };
  }

  private scrollToBottomSoon() {
    setTimeout(() => this.virtualList?.scrollToBottom());
  }
}
