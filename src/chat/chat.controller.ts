import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  UseGuards,
  Req,
} from '@nestjs/common';
import { ChatService } from './chat.service';
import { JwtGuard } from '../auth/guard/jwt.guard';
import { ThrottlerGuard, Throttle } from '@nestjs/throttler';

@Controller('chat')
@UseGuards(ThrottlerGuard, JwtGuard) // 🔥 apply rate limit here
export class ChatController {
  constructor(private chatService: ChatService) {}

  // 🚀 Create or Continue Chat
  @Post()
  @Throttle({ default: { limit: 5, ttl: 60000 } }) // 5 req / 60s
  async chat(
    @Req() req,
    @Body('prompt') prompt: string,
    @Body('chatId') chatId?: string,
  ) {
    return this.chatService.chat(prompt, req.user.sub, chatId);
  }

  // 📜 Get all chats
  @Get()
  async getUserChats(@Req() req) {
    return this.chatService.getUserChats(req.user.sub);
  }

  // 📂 Get specific chat
  @Get(':chatId')
  async getChat(@Req() req, @Param('chatId') chatId: string) {
    return this.chatService.getChat(chatId, req.user.sub);
  }
}