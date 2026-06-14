import { Injectable, OnDestroy } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { BehaviorSubject, Observable } from 'rxjs';

export interface ChatMessage {
  id: string;
  username: string;
  text: string;
  timestamp: number;
  color: string;
}

export interface OnlineUser {
  id: string;
  username: string;
  color: string;
}

@Injectable({ providedIn: 'root' })
export class SocketService implements OnDestroy {
  private socket: Socket | null = null;
  private messagesSubject = new BehaviorSubject<ChatMessage[]>([]);
  private usersSubject = new BehaviorSubject<OnlineUser[]>([]);
  private connectedSubject = new BehaviorSubject<boolean>(false);
  private username = '';

  messages$ = this.messagesSubject.asObservable();
  users$ = this.usersSubject.asObservable();
  connected$ = this.connectedSubject.asObservable();

  connect(url: string, username: string): void {
    if (this.socket?.connected) return;

    this.username = username;
    this.socket = io(url, {
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    this.socket.on('connect', () => {
      this.connectedSubject.next(true);
      this.socket?.emit('join', { username });
    });

    this.socket.on('disconnect', () => {
      this.connectedSubject.next(false);
    });

    this.socket.on('message', (msg: ChatMessage) => {
      const current = this.messagesSubject.value;
      this.messagesSubject.next([...current, msg]);
    });

    this.socket.on('history', (history: ChatMessage[]) => {
      this.messagesSubject.next(history);
    });

    this.socket.on('users', (users: OnlineUser[]) => {
      this.usersSubject.next(users);
    });
  }

  sendMessage(text: string): void {
    if (!this.socket?.connected || !text.trim()) return;
    this.socket.emit('message', { text: text.trim() });
  }

  disconnect(): void {
    this.socket?.disconnect();
    this.socket = null;
    this.connectedSubject.next(false);
    this.messagesSubject.next([]);
    this.usersSubject.next([]);
  }

  ngOnDestroy(): void {
    this.disconnect();
  }
}
