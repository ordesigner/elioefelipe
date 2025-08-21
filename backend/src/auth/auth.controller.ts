import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { IsEmail, IsOptional, IsString, MinLength } from 'class-validator';

class RegisterDto {
  @IsString() name: string;
  @IsEmail() email: string;
  @MinLength(6) password: string;
  @IsString() crp: string;
  @IsString() phone: string;
  @IsOptional() @IsString() bio?: string;
}

class LoginDto {
  @IsEmail() email: string;
  @MinLength(6) password: string;
}

@Controller('auth')
export class AuthController {
  constructor(private auth: AuthService) {}

  @Post('register-professional')
  register(@Body() body: RegisterDto) {
    return this.auth.registerProfessional(body);
  }

  @Post('login')
  login(@Body() body: LoginDto) {
    return this.auth.login(body.email, body.password);
  }
}

