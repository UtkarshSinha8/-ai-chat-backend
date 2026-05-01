import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ChatService {
  constructor(
    private config: ConfigService,
    private prisma: PrismaService,
  ) {}

  // 🔥 Create OR Continue Chat
  async chat(prompt: string, userId: string, chatId?: string) {
    try {
      const apiKey = this.config.get<string>('OPENROUTER_API_KEY');

      let chat;

      // 1️⃣ Check if continuing existing chat
      if (chatId) {
        chat = await this.prisma.chat.findFirst({
          where: {
            id: chatId,
            userId,
          },
          include: {
            messages: true,
          },
        });

        if (!chat) {
          throw new Error('Chat not found or unauthorized');
        }
      } else {
        // 2️⃣ Create new chat
        chat = await this.prisma.chat.create({
          data: {
            userId,
            title: prompt.slice(0, 30),
          },
          include: {
            messages: true,
          },
        });
      }

      // 3️⃣ Save user message
      await this.prisma.message.create({
        data: {
          chatId: chat.id,
          role: 'user',
          content: prompt,
        },
      });

      // 4️⃣ Build conversation context
      const previousMessages = chat.messages.map((msg) => ({
        role: msg.role,
        content: msg.content,
      }));

      const messages = [
        ...previousMessages,
        { role: 'user', content: prompt },
      ];

      // 5️⃣ Call AI
      const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'http://localhost:3000',
          'X-Title': 'ai-chat-app',
        },
        body: JSON.stringify({
          model: 'openai/gpt-3.5-turbo',
          messages,
        }),
      });

      const data = await res.json();

      const reply =
        data?.choices?.[0]?.message?.content || 'No response';

      // 6️⃣ Save AI response
      await this.prisma.message.create({
        data: {
          chatId: chat.id,
          role: 'assistant',
          content: reply,
        },
      });

      return {
        chatId: chat.id,
        response: reply,
      };

    } catch (error: any) {
      console.error('CHAT ERROR:', error);
      throw new InternalServerErrorException(error.message);
    }
  }

  // 📜 Get all chats (sidebar)
  async getUserChats(userId: string) {
    return this.prisma.chat.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        title: true,
        createdAt: true,
      },
    });
  }

  // 📂 Get single chat (secure)
  async getChat(chatId: string, userId: string) {
    return this.prisma.chat.findFirst({
      where: {
        id: chatId,
        userId,
      },
      include: {
        messages: true,
      },
    });
  }
}