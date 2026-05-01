import { Controller, Get, UseGuards } from '@nestjs/common';
import { AppService } from './app.service';
import { JwtGuard } from './auth/guard/jwt.guard';

@Controller()
export class AppController {
  constructor(private appService: AppService) {}

  @UseGuards(JwtGuard)
  @Get('protected')
  protectedRoute() {
    return { message: 'You are authenticated' };
  }
}