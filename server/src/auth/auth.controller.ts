import { Controller, Get, UseGuards, Request, HttpException, HttpStatus } from '@nestjs/common';
import { JwtAuthGuard } from './guards/jwt-auth.guard.js';
import { ConfigService } from '@nestjs/config';

@Controller('auth')
export class AuthController {
  constructor(private configService: ConfigService) {}
  
  @UseGuards(JwtAuthGuard)
  @Get('me')
  async getProfile(@Request() req) {
    try {
      const domain = this.configService.get('auth.domain');
      const response = await fetch(`https://${domain}/userinfo`, {
        headers: {
          Authorization: req.headers.authorization,
        },
      });

      if (!response.ok) {
        throw new HttpException('Failed to fetch user info', HttpStatus.INTERNAL_SERVER_ERROR);
      }

      const userInfo = await response.json();

      return {
        user: {
          auth0Id: req.user.auth0Id,
          email: userInfo.email,
          emailVerified: userInfo.email_verified,
        },
      };
    } catch (error) {
      throw new HttpException('Failed to fetch user info', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}