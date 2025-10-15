// src/email/email.service.ts
import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import sgMail from '@sendgrid/mail';
import { UserProfile } from '../profiles/entities/user-profile.entity.js';
import { CompanyProfile } from '../profiles/entities/company-profile.entity.js';

interface SendInvitationEmailParams {
  to: string;
  recommenderName: string;
  recipientId: string;
  inviteLink: string;
  personalMessage?: string;
}

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);

  constructor(
    @InjectRepository(UserProfile)
    private readonly userProfileRepo: Repository<UserProfile>,
    @InjectRepository(CompanyProfile)
    private readonly companyProfileRepo: Repository<CompanyProfile>,
  ) {
    // Initialize SendGrid with API key
    if (process.env.SENDGRID_API_KEY) {
      sgMail.setApiKey(process.env.SENDGRID_API_KEY);
    }
  }

  /**
   * Send invitation email to recommender
   */
  async sendInvitationEmail(
    params: SendInvitationEmailParams & { replyTo?: string },
  ): Promise<void> {
    const {
      to,
      recommenderName,
      recipientId,
      inviteLink,
      personalMessage,
      replyTo,
    } = params;

    const recipientName = await this.getRecipientName(recipientId);

    const msg = {
      to,
      from: process.env.SENDGRID_FROM_EMAIL || 'fayazjani7576@gmail.com',
      replyTo: replyTo || process.env.SENDGRID_FROM_EMAIL, // fallback
      subject: `${recipientName} has requested a recommendation`,
      text: this.getPlainTextEmail(
        recommenderName,
        recipientName,
        inviteLink,
        personalMessage,
      ),
      html: this.getHtmlEmail(
        recommenderName,
        recipientName,
        inviteLink,
        personalMessage,
      ),
    };

    try {
      await sgMail.send(msg);
      this.logger.log(`Invitation email sent to ${to}`);
    } catch (error) {
      this.logger.error(`Failed to send email to ${to}`, error);
      throw error;
    }
  }

  /**
   * Get plain text version of email
   */
  private getPlainTextEmail(
    recommenderName: string,
    recipientName: string,
    inviteLink: string,
    personalMessage?: string,
  ): string {
    return `
Hi ${recommenderName},

${recipientName} has requested a professional recommendation from you on Recommendas.

${personalMessage ? `Personal message from ${recipientName}:\n"${personalMessage}"\n\n` : ''}

Write your recommendation here:
${inviteLink}

This link will expire in 30 days.

Best regards,
The Recommendas Team
    `.trim();
  }

  /**
   * Get HTML version of email
   */
  private getHtmlEmail(
    recommenderName: string,
    recipientName: string,
    inviteLink: string,
    personalMessage?: string,
  ): string {
    return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: #4F46E5; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
    .content { background: #f9fafb; padding: 30px; border: 1px solid #e5e7eb; }
    .nbtn{
        display: inline-block;
        background: #4F46E5;
        color: #e5e7eb;
        padding: 12px 30px;
        text-decoration: none;
        border-radius: 6px;
        margin: 20px 0;
      }
    .message-box { background: white; padding: 15px; margin: 20px 0; border-left: 4px solid #4F46E5; border-radius: 4px; }
    .btn { display: inline-block; background: #4F46E5; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; margin: 20px 0; }
    .footer { text-align: center; color: #6b7280; font-size: 12px; margin-top: 20px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Recommendas</h1>
    </div>
    <div class="content">
      <h2>Hi ${recommenderName},</h2>
      <p><strong>${recipientName}</strong> has requested a professional recommendation from you on Recommendas.</p>
      
      ${
        personalMessage
          ? `
      <div class="message-box">
        <p><strong>Personal message from ${recipientName}:</strong></p>
        <p>${personalMessage}</p>
      </div>
      `
          : ''
      }
      
      <p>Click the button below to write your recommendation:</p>
      <center>
        <a href="${inviteLink}" class="nbtn">Write Recommendation</a>
      </center>
      
      <p style="color: #6b7280; font-size: 14px;">Or copy this link: <br>${inviteLink}</p>
      
      <p style="color: #ef4444; font-size: 14px;">⚠️ This link will expire in 30 days.</p>
    </div>
    <div class="footer">
      <p>This email was sent by Recommendas. If you didn't expect this email, please ignore it.</p>
    </div>
  </div>
</body>
</html>
    `.trim();
  }

  /**
   * Helper: Get recipient name from database
   */
  private async getRecipientName(recipientId: string): Promise<string> {
    // Try to find user profile first
    const userProfile = await this.userProfileRepo.findOne({
      where: { auth0Id: recipientId },
    });
    if (userProfile) {
      return `${userProfile.firstName} ${userProfile.lastName}`.trim();
    }

    // Try to find company profile
    const companyProfile = await this.companyProfileRepo.findOne({
      where: { auth0Id: recipientId },
    });
    if (companyProfile) {
      return companyProfile.companyName;
    }

    return 'Unknown User';
  }
}
