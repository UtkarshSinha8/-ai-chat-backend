import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service';

@Injectable()
export class AppService {
  constructor(private prisma: PrismaService) {}

  async createUser() {
    return this.prisma.user.create({
      data: {
        email: 'test@test.com',
        password: '123456',
      },
    });
  }
}