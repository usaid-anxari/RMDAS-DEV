// src/invitations/invitations.service.ts
import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { randomUUID } from 'crypto';
import {
  Invitation,
  InvitationStatus,
  RecipientType,
} from './entities/invitation.entity.js';
import {
  CreateInvitationDto,
  InvitationResponseDto,
  InvitationStatsDto,
} from './dto/create-invitation.dto.js';
import { UserProfile } from '../profiles/entities/user-profile.entity.js';
import { CompanyProfile } from '../profiles/entities/company-profile.entity.js';
import { EmailService } from '../emails/emails.service.js';

@Injectable()
export class InvitationsService {
  constructor(
    @InjectRepository(Invitation)
    private readonly invitationRepo: Repository<Invitation>,
    @InjectRepository(UserProfile)
    private readonly userProfileRepo: Repository<UserProfile>,
    @InjectRepository(CompanyProfile)
    private readonly companyProfileRepo: Repository<CompanyProfile>,
    private readonly emailService: EmailService,
  ) {}

  /**
   * Create and send an invitation
   */
  async create(
    dto: CreateInvitationDto,
    recipientId: string,
    requesterEmail: string,
  ): Promise<InvitationResponseDto> {
    const token = randomUUID();

    // Get the profile ownerId from auth0Id
    const profile = await this.getProfileByAuth0Id(recipientId);
    if (!profile) {
      throw new NotFoundException('User profile not found');
    }

    const recipientOwnerId = profile.ownerId;
    const recipientType =
      profile.type === 'user' ? RecipientType.USER : RecipientType.COMPANY;

    // Get recipient name for the invitation
    const recipientName = await this.getRecipientName(recipientOwnerId, recipientType);

    const invitation = this.invitationRepo.create({
      recipientId: recipientOwnerId,
      recipientName,
      recipientType,
      recommenderName: dto.recommenderName,
      recommenderEmail: dto.recommenderEmail,
      recommenderCompany: dto.recommenderCompany || 'Unknown Company',
      relationship: dto.relationship,
      personalMessage: dto.personalMessage,
      token,
      status: InvitationStatus.PENDING,
      expiresAt: this.getExpiryDate(),
    });

    const saved = await this.invitationRepo.save(invitation);

    // Send email via EmailService
    await this.emailService.sendInvitationEmail({
      to: dto.recommenderEmail,
      recommenderName: dto.recommenderName,
      recipientId: recipientId,
      inviteLink: `${process.env.FRONTEND_URL || 'http://localhost:3001'}/invite/${token}`,
      personalMessage: dto.personalMessage,
      replyTo: requesterEmail, // 👈 important
    });

    return this.toResponseDto(saved);
  }

  /**
   */
  async findAllByRecipient(auth0Id: string): Promise<InvitationResponseDto[]> {
    // Get the profile ownerId from auth0Id
    const profile = await this.getProfileByAuth0Id(auth0Id);
    if (!profile) {
      return []; // Return empty array if no profile found
    }

    const invitations = await this.invitationRepo.find({
      where: { recipientId: profile.ownerId },
      order: { createdAt: 'DESC' },
    });
    return invitations.map((i) => this.toResponseDto(i));
  }

  /**
   * Get invitation details by token (public)
   */
  async findByToken(
    token: string,
  ): Promise<Invitation & { recipientName: string }> {
    const invitation = await this.invitationRepo.findOne({
      where: { token },
    });

    if (!invitation) {
      throw new NotFoundException('Invitation not found');
    }

    // Optionally check expiry
    if (new Date(invitation.expiresAt) < new Date()) {
      throw new ForbiddenException('Invitation link has expired');
    }

    const recipientName = await this.getRecipientName(
      invitation.recipientId,
      invitation.recipientType,
    );

    return { ...invitation, recipientName };
  }

  async remove(id: string, auth0Id: string): Promise<void> {
    const invitation = await this.invitationRepo.findOne({ where: { id } });

    if (!invitation) {
      throw new NotFoundException('Invitation not found');
    }

    // Get the profile ownerId from auth0Id
    const profile = await this.getProfileByAuth0Id(auth0Id);
    if (!profile || invitation.recipientId !== profile.ownerId) {
      throw new ForbiddenException(
        'You do not have permission to delete this invitation',
      );
    }

    await this.invitationRepo.remove(invitation);
  }

  /**
   * Calculate invitation stats
   */
  async getStats(auth0Id: string): Promise<InvitationStatsDto> {
    // Get the profile ownerId from auth0Id
    const profile = await this.getProfileByAuth0Id(auth0Id);
    if (!profile) {
      return {
        totalInvites: 0,
        completedInvites: 0,
        pendingInvites: 0,
        expiredInvites: 0,
      };
    }

    const recipientId = profile.ownerId;
    const total = await this.invitationRepo.count({ where: { recipientId } });
    const completed = await this.invitationRepo.count({
      where: { recipientId, status: InvitationStatus.COMPLETED },
    });
    const expired = await this.invitationRepo.count({
      where: { recipientId, status: InvitationStatus.EXPIRED },
    });
    const pending = total - completed - expired;

    return {
      totalInvites: total,
      completedInvites: completed,
      pendingInvites: pending,
      expiredInvites: expired,
    };
  }

  /**
   * Utility - Convert to DTO
   */
  private toResponseDto(entity: Invitation): InvitationResponseDto {
    return {
      id: entity.id,
      recipientId: entity.recipientId,
      recipientType: entity.recipientType,
      recommenderName: entity.recommenderName,
      recommenderEmail: entity.recommenderEmail,
      recommenderCompany: entity.recommenderCompany,
      relationship: entity.relationship,
      personalMessage: entity.personalMessage,
      status: entity.status,
      token: entity.token,
      expiresAt: entity.expiresAt,
      createdAt: entity.createdAt,
      inviteLink: `${process.env.FRONTEND_URL || 'http://localhost:3001'}/invite/${entity.token}`,
      hasRecommendation: entity.status === InvitationStatus.COMPLETED,
    };
  }

  /**
   * Get recipient name based on ownerId and type
   */
  private async getRecipientName(
    recipientId: string,
    recipientType: RecipientType,
  ): Promise<string> {
    if (recipientType === RecipientType.USER) {
      const userProfile = await this.userProfileRepo.findOne({
        where: { ownerId: recipientId },
      });
      return userProfile
        ? `${userProfile.firstName} ${userProfile.lastName}`.trim()
        : 'Unknown User';
    } else {
      const companyProfile = await this.companyProfileRepo.findOne({
        where: { ownerId: recipientId },
      });
      return companyProfile ? companyProfile.companyName : 'Unknown Company';
    }
  }

  /**
   * Get profile by auth0Id and return ownerId and type
   */
  private async getProfileByAuth0Id(
    auth0Id: string,
  ): Promise<{ ownerId: string; type: 'user' | 'company' } | null> {
    const userProfile = await this.userProfileRepo.findOne({
      where: { auth0Id },
    });
    if (userProfile) {
      return { ownerId: userProfile.ownerId, type: 'user' };
    }

    const companyProfile = await this.companyProfileRepo.findOne({
      where: { auth0Id },
    });
    if (companyProfile) {
      return { ownerId: companyProfile.ownerId, type: 'company' };
    }

    return null;
  }

  /**
   * Update invitation status
   */
  async updateStatus(id: string, status: InvitationStatus): Promise<void> {
    await this.invitationRepo.update(id, { status });
  }

  private getExpiryDate(): Date {
    const date = new Date();
    date.setDate(date.getDate() + 7);
    return date;
  }
}
