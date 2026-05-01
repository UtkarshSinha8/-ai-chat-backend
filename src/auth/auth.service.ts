import { Injectable, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AuthDto } from './dto/auth.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
  private prisma: PrismaService,
  private jwt: JwtService,
) {}

  async signup(dto: AuthDto) {
    // hash password
    const hash = await bcrypt.hash(dto.password, 10);

    try {
      // save user
      const user = await this.prisma.user.create({
        data: {
          email: dto.email,
          password: hash,
        },
      });

      return user;
    } catch (error) {
      throw new ForbiddenException('Email already in use');
    }
  }
  async signin(dto: AuthDto) {
  // find user
  const user = await this.prisma.user.findUnique({
    where: { email: dto.email },
  });

  // if user not found
  if (!user) {
    throw new ForbiddenException('Invalid credentials');
  }

  // compare password
  const pwMatches = await bcrypt.compare(dto.password, user.password);

  if (!pwMatches) {
    throw new ForbiddenException('Invalid credentials');
  }

  // generate token
  return this.signToken(user.id, user.email);
}
async signToken(userId: string, email: string) {
  const payload = {
    sub: userId,
    email,
  };

  const token = await this.jwt.signAsync(payload);

  return {
    access_token: token,
  };
}
}
