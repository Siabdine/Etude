import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private auth: AuthService) {}

  @Post('register')
  register(@Body() data) {
    return this.auth.register(data);
  }

  @Post('login')
  login(@Body() data) {
    return this.auth.login(data.email, data.password);
  }
}
