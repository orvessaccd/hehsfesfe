import { Component, OnInit, OnDestroy, ViewChild, ElementRef, AfterViewChecked, ChangeDetectionStrategy } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { SocketService, ChatMessage, OnlineUser } from '../../services/socket.service';
import { EmotionStyleService } from '../../services/emotion-style.service';
import { ButtonComponent } from '../../components/ui/button.component';
import {
  CardComponent,
  CardHeaderComponent,
  CardTitleComponent,
  CardDescriptionComponent,
  CardContentComponent,
  CardFooterComponent,
} from '../../components/ui/card.component';
import { InputComponent } from '../../components/ui/input.component';
import { BadgeComponent } from '../../components/ui/badge.component';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [
    FormsModule,
    ButtonComponent,
    CardComponent,
    CardHeaderComponent,
    CardTitleComponent,
    CardDescriptionComponent,
    CardContentComponent,
    CardFooterComponent,
    InputComponent,
    BadgeComponent
],
  templateUrl: './chat.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './chat.component.scss',
})
export class ChatComponent implements OnInit, OnDestroy, AfterViewChecked {
  @ViewChild('messagesContainer') messagesContainer!: ElementRef<HTMLDivElement>;

  username = '';
  messageText = '';
  joined = false;
  connected = false;
  messages: ChatMessage[] = [];
  users: OnlineUser[] = [];
  darkMode = false;

  presenceClass = '';
  statusClass = '';

  private subs: Subscription[] = [];
  private shouldScroll = false;

  constructor(
    private socketService: SocketService,
    private emotionStyle: EmotionStyleService
  ) {}

  ngOnInit(): void {
    this.emotionStyle.injectGlobalStyles();
    this.statusClass = this.emotionStyle.getStatusIndicatorClass(false);
  }

  joinChat(): void {
    if (!this.username.trim()) return;
    this.socketService.connect(environment.socketUrl, this.username.trim());
    this.joined = true;

    this.subs.push(
      this.socketService.connected$.subscribe((c) => {
        this.connected = c;
        this.statusClass = this.emotionStyle.getStatusIndicatorClass(c);
      }),
      this.socketService.messages$.subscribe((msgs) => {
        this.messages = msgs;
        this.shouldScroll = true;
      }),
      this.socketService.users$.subscribe((users) => {
        this.users = users;
        this.presenceClass = this.emotionStyle.getPresenceGradientClass(users.length);
      })
    );
  }

  sendMessage(): void {
    if (!this.messageText.trim()) return;
    this.socketService.sendMessage(this.messageText);
    this.messageText = '';
  }

  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.sendMessage();
    }
  }

  getBubbleClass(msg: ChatMessage): string {
    return this.emotionStyle.getMessageBubbleClass(msg.username === this.username);
  }

  formatTime(ts: number): string {
    return new Date(ts).toLocaleTimeString('zh-CN', {
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  toggleDarkMode(): void {
    this.darkMode = !this.darkMode;
    document.documentElement.classList.toggle('dark', this.darkMode);
  }

  leaveChat(): void {
    this.subs.forEach((s) => s.unsubscribe());
    this.subs = [];
    this.socketService.disconnect();
    this.joined = false;
    this.messages = [];
    this.users = [];
  }

  ngAfterViewChecked(): void {
    if (this.shouldScroll && this.messagesContainer) {
      const el = this.messagesContainer.nativeElement;
      el.scrollTop = el.scrollHeight;
      this.shouldScroll = false;
    }
  }

  ngOnDestroy(): void {
    this.leaveChat();
  }
}
