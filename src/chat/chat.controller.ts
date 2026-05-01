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

@Controller('chat')
export class ChatController {
  constructor(private chatService: ChatService) {}

  // 🚀 Create OR Continue Chat
  @UseGuards(JwtGuard)
  @Post()
  async chat(
    @Req() req,
    @Body('prompt') prompt: string,
    @Body('chatId') chatId?: string,
  ) {
    return this.chatService.chat(prompt, req.user.sub, chatId);
  }

  // 📜 Get all chats
  @UseGuards(JwtGuard)
  @Get()
  async getUserChats(@Req() req) {
    return this.chatService.getUserChats(req.user.sub);
  }

  // 📂 Get specific chat
  @UseGuards(JwtGuard)
  @Get(':chatId')
  async getChat(@Req() req, @Param('chatId') chatId: string) {
    return this.chatService.getChat(chatId, req.user.sub);
  }
}