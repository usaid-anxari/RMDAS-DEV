// src/invitations/invitations.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Invitation } from './entities/invitation.entity.js';
import { UserProfile } from '../profiles/entities/user-profile.entity.js';
import { CompanyProfile } from '../profiles/entities/company-profile.entity.js';
import { InvitationsController } from './invitation.controller.js';
import { InvitationsService } from './invitation.service.js';
import { EmailService } from '../emails/emails.service.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([Invitation, UserProfile, CompanyProfile]),
  ],
  controllers: [InvitationsController],
  providers: [InvitationsService, EmailService],
  exports: [InvitationsService],
})
export class InvitationsModule {}
