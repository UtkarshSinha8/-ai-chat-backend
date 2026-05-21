import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';

import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { ChatModule } from './chat/chat.module';
import { RedisModule } from './redis/redis.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // ✅ Correct for your version
    ThrottlerModule.forRoot({
      throttlers: [
        {
          ttl: 60000, // 🔥 IMPORTANT → milliseconds
          limit: 5,
        },
      ],
    }),

    PrismaModule,
    RedisModule,
    AuthModule,
    ChatModule,
  ],

  // 🔥 THIS IS THE REAL FIX
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}