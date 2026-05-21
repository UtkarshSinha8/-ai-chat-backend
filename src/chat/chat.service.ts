import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';
import { RedisService } from '../redis/redis.service';
import * as crypto from 'crypto';

@Injectable()
export class ChatService {
  constructor(
    private config: ConfigService,
    private prisma: PrismaService,
    private redis: RedisService,
  ) {}

  //  Helper for cache key
  private generateCacheKey(userId: string, prompt: string) {
    const hash = crypto.createHash('sha256').update(prompt).digest('hex');
    return `chat:${userId}:${hash}`;
  }

  //  Create OR Continue Chat
  async chat(prompt: string, userId: string, chatId?: string) {
    try {
      const apiKey = this.config.get<string>('OPENROUTER_API_KEY');

      let chat;

      // Get or create chat
      if (chatId) {
        chat = await this.prisma.chat.findFirst({
          where: { id: chatId, userId },
          include: { messages: true },
        });

        if (!chat) {
          throw new Error('Chat not found or unauthorized');
        }
      } else {
        chat = await this.prisma.chat.create({
          data: {
            userId,
            title: prompt.slice(0, 30),
          },
          include: { messages: true },
        });
      }

      //  CACHE CHECK
      const cacheKey = this.generateCacheKey(userId, prompt);
      const cached = await this.redis.get(cacheKey);

      if (cached) {
        console.log(' CACHE HIT');

        // store user message
        await this.prisma.message.create({
          data: {
            chatId: chat.id,
            role: 'user',
            content: prompt,
          },
        });

        //  store assistant message
        await this.prisma.message.create({
          data: {
            chatId: chat.id,
            role: 'assistant',
            content: cached,
          },
        });

        return {
          chatId: chat.id,
          response: cached,
          cached: true,
        };
      }

      //  Store user message
      await this.prisma.message.create({
        data: {
          chatId: chat.id,
          role: 'user',
          content: prompt,
        },
      });

      //  Build conversation context
      const previousMessages = chat.messages.map((msg) => ({
        role: msg.role,
        content: msg.content,
      }));

      const messages = [
        ...previousMessages,
        { role: 'user', content: prompt },
      ];

      // 4 Call AI
      const res = await fetch(
        'https://openrouter.ai/api/v1/chat/completions',
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
            'HTTP-Referer': 'http://localhost:3000',
            'X-Title': 'ai-chat-app',
          },
          body: JSON.stringify({
            model: 'openai/gpt-3.5-turbo',
            messages,
          }),
        },
      );

      const data = await res.json();

      const reply =
        data?.choices?.[0]?.message?.content || 'No response';

      //  STORE IN CACHE (10 min TTL)
      await this.redis.set(cacheKey, reply, 600);

      //  Store AI response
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

  //  Get all chats 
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

  //  Get single chat (secure)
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