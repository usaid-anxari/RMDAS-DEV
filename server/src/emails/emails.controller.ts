import { Controller, Post, Body } from '@nestjs/common';
import { EmailService } from './emails.service.js';

interface SendInvitationEmailDto {
  to: string;
  recommenderName: string;
  recipientId: string;
  inviteLink: string;
  personalMessage?: string;
}

@Controller('emails')
export class EmailsController {
  constructor(private readonly emailsService: EmailService) {}

  @Post('send-invitation')
  async sendInvitation(@Body() dto: SendInvitationEmailDto) {
    await this.emailsService.sendInvitationEmail(dto);
    return { success: true, message: 'Invitation email sent successfully' };
  }
}