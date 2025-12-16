import { Module } from '@nestjs/common';
import { MessagesService } from './messages.service';
import { ChatGateway } from './chat/chat.gateway';

@Module({
  providers: [MessagesService, ChatGateway],
  exports: [MessagesService],
})
export class MessagesModule {}