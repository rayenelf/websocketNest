import { Injectable } from '@nestjs/common';
import { Message } from './entities/message.entity';

@Injectable()
export class MessagesService {
  private messages: Message[] = [];

  async create(content: string, status: string): Promise<Message> {
    const message = new Message(
      Date.now(),
      content,
      status,
    );
    this.messages.push(message);
    return message;
  }

  async findAll(): Promise<Message[]> {
    return this.messages;
  }
}
