// src/recommendations/recommendations.service.ts
import {
  Injectable,
  NotFoundException,
  BadRequestException,
  Logger,
} from '@nestjs/common';

import {
  GetContextResponseDto,
  SubmitRecommendationDto,
  SubmitRecommendationResponseDto,
} from '../recommendations/dto/recommendas.dto.js';
import { RecommendationsRepository } from './recommendation.repository.js';
import { AiService } from '../ai/ai.service.js';
import { InvitationStatus } from '../invitation/entities/invitation.entity.js';
import { InvitationsService } from '../invitation/invitation.service.js';
import {
  RecommendationStatus,
  Recommendation,
  SignatureType,
} from './entity/recommendation.entity.js';
import { ProfilesService } from '../profiles/profiles.service.js';

@Injectable()
export class RecommendationsService {
  private readonly logger = new Logger(RecommendationsService.name);

  constructor(
    private readonly recommendationsRepo: RecommendationsRepository,
    private readonly invitationsRepo: InvitationsService,
    private readonly aiService: AiService,
    private readonly profilesService: ProfilesService,
  ) {}

  async getWritingContext(token: string): Promise<GetContextResponseDto> {
    this.logger.log(`Getting context for token: ${token.substring(0, 8)}...`);
    console.log(`Getting context for token: ${token.substring(0, 8)}...`);

    // Find invitation by token
    const invitation = await this.invitationsRepo.findByToken(token);

    if (!invitation) {
      throw new NotFoundException('Invitation not found or invalid');
    }

    // Check if expired
    if (new Date() > invitation.expiresAt) {
      throw new BadRequestException('This invitation has expired');
    }

    // Check if already completed
    if (invitation.status === InvitationStatus.COMPLETED) {
      const existingRec = await this.recommendationsRepo.findByInvitationId(
        invitation.id,
      );
      if (existingRec && existingRec.isLocked) {
        throw new BadRequestException(
          'A recommendation has already been submitted for this invitation',
        );
      }
    }

    // Get recipient name from invitation (it already has recipientName)
    return new GetContextResponseDto({
      recipientName: invitation.recipientName,
      recipientType: invitation.recipientType,
      recommenderName: invitation.recommenderName,
      relationship: invitation.relationship,
      personalMessage: invitation.personalMessage,
      expiresAt: invitation.expiresAt,
    });
  }

  /**
   * STEP 2: Improve text using AI
   * POST /api/recommendations/improve
   */
  //   async improveText(dto: ImproveTextDto): Promise<ImproveTextResponseDto> {
  //     this.logger.log('Improving text with AI');

  //     if (!dto.content || dto.content.trim().length === 0) {
  //       throw new BadRequestException('Content cannot be empty');
  //     }

  //     try {
  //       const result = await this.aiService.improveGrammar(dto.content);

  //       return new ImproveTextResponseDto({
  //         improvedText: result.improvedText,
  //         changes: result.changes,
  //         originalLength: dto.content.length,
  //         improvedLength: result.improvedText.length,
  //       });
  //     } catch (error) {
  //       this.logger.error('AI improvement failed', error);
  //       throw new BadRequestException(
  //         'Failed to improve text. Please try again.',
  //       );
  //     }
  //   }

  /**
   * STEP 3: Submit recommendation (final submission with lock)
   * POST /api/recommendations/submit
   */
  async submitRecommendation(
    dto: SubmitRecommendationDto,
  ): Promise<SubmitRecommendationResponseDto> {
    this.logger.log(
      `Submitting recommendation for token: ${dto.token.substring(0, 8)}...`,
    );

    // Validate invitation
    const invitation = await this.invitationsRepo.findByToken(dto.token);

    if (!invitation) {
      throw new NotFoundException('Invitation not found');
    }

    if (new Date() > invitation.expiresAt) {
      throw new BadRequestException('This invitation has expired');
    }

    // Check if already has locked recommendation
    const hasLocked = await this.recommendationsRepo.hasLockedRecommendation(
      invitation.id,
    );

    if (hasLocked) {
      throw new BadRequestException(
        'A recommendation has already been submitted for this invitation',
      );
    }

    // Validate consent
    if (!dto.consent) {
      throw new BadRequestException(
        'You must consent to submit this recommendation',
      );
    }

    // Validate content length
    if (dto.content.trim().length < 50) {
      throw new BadRequestException(
        'Recommendation is too short (minimum 50 characters)',
      );
    }

    // Create recommendation
    const recommendation = await this.recommendationsRepo.create({
      invitationId: invitation.id,
      recipientId: invitation.recipientId,
      recommenderName: invitation.recommenderName,
      recommenderEmail: invitation.recommenderEmail,
      recommenderPosition: dto.recommenderPosition || invitation.recommenderCompany || 'Unknown Company',
      recommendationType: dto.recommendationType || 'job',
      content: dto.content.trim(),
      signatureType: dto.signatureType === 'drawn' ? SignatureType.DRAWN : 
                     dto.signatureType === 'typed' ? SignatureType.TYPED : SignatureType.NONE,
      signatureData: dto.signatureData || undefined,
      isLocked: true,
      status: RecommendationStatus.COMPLETED,
      submittedAt: new Date(),
    });

    // Update invitation status
    await this.invitationsRepo.updateStatus(
      invitation.id,
      InvitationStatus.COMPLETED,
    );

    this.logger.log(
      `Recommendation submitted successfully: ${recommendation.id}`,
    );

    // TODO: Send notification email to recipient

    



    // TODO: Generate PDF asynchronously

    return new SubmitRecommendationResponseDto({
      id: recommendation.id,
      recipientId: recommendation.recipientId,
      recommenderName: recommendation.recommenderName,
      status: recommendation.status,
      isLocked: recommendation.isLocked,
      submittedAt: recommendation.submittedAt,
      message: 'Recommendation submitted successfully!',
    });
  }

  /**
   * Get all recommendations for a recipient (for dashboard)
   */
  async getRecommendationsForRecipient(
    recipientId: string,
  ): Promise<Recommendation[]> {
    return await this.recommendationsRepo.findByRecipientId(
      recipientId,
      RecommendationStatus.COMPLETED,
    );
  }

  /**
   * Toggle featured status for recommendation
   */
  async toggleFeatured(id: string, auth0Id: string): Promise<any> {
    const profileResult = await this.profilesService.findProfileByAuth0Id(auth0Id);
    
    if (!profileResult) {
      throw new NotFoundException('User profile not found');
    }

    const ownerId = profileResult.profile.ownerId;
    const updated = await this.recommendationsRepo.toggleFeatured(id, ownerId);
    
    if (!updated) {
      throw new NotFoundException('Failed to update recommendation');
    }

    return {
      id: updated.id,
      isFeatured: (updated as any).isFeatured,
      updatedAt: updated.updatedAt
    };
  }

  /**
   * Get recommendations for authenticated user
   */
  async getRecommendationsForUser(auth0Id: string): Promise<any> {
    // First, find the user's profile to get their ownerId
    const profileResult = await this.profilesService.findProfileByAuth0Id(auth0Id);
    
    if (!profileResult) {
      throw new NotFoundException('User profile not found');
    }

    const ownerId = profileResult.profile.ownerId;
    const recommendations = await this.recommendationsRepo.findByRecipientId(ownerId);
    
    // Transform the data to match frontend expectations
    return recommendations.map(rec => ({
      id: rec.id,
      name: rec.recommendationType ? `${rec.recommendationType.charAt(0).toUpperCase() + rec.recommendationType.slice(1)} Recommendation` : 'Recommendation',
      recommender: rec.recommenderName,
      company: rec.recommenderPosition || 'Unknown Company',
      date: rec.submittedAt ? new Date(rec.submittedAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      }) : new Date(rec.createdAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      }),
      status: rec.status === RecommendationStatus.COMPLETED ? 'completed' : 'pending',
      content: rec.content,
      recommenderEmail: rec.recommenderEmail,
      signatureType: rec.signatureType,
      signatureData: rec.signatureData,
      isLocked: rec.isLocked,
      isFeatured: rec.isFeatured,
      submittedAt: rec.submittedAt,
      createdAt: rec.createdAt
    }));
  }
}
