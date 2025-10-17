// src/recommendations/recommendations.repository.ts
import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Recommendation, RecommendationStatus } from './entity/recommendation.entity.js';

@Injectable()
export class RecommendationsRepository {
  private readonly logger = new Logger(RecommendationsRepository.name);

  constructor(
    @InjectRepository(Recommendation)
    private readonly repository: Repository<Recommendation>,
  ) {}

  /**
   * Create a new recommendation
   */
  async create(data: Partial<Recommendation>): Promise<Recommendation> {
    this.logger.log('Creating new recommendation');
    const recommendation = this.repository.create(data);
    return await this.repository.save(recommendation);
  }

  /**
   * Find recommendation by invitation ID
   * Used to check if invitation already has a recommendation
   */
  async findByInvitationId(invitationId: string): Promise<Recommendation | null> {
    return await this.repository.findOne({
      where: { invitationId },
    });
  }

  /**
   * Find recommendation by ID
   */
  async findById(id: string): Promise<Recommendation | null> {
    return await this.repository.findOne({
      where: { id },
    });
  }

  /**
   * Find all recommendations for a recipient
   * Used for user dashboard
   */
  async findByRecipientId(
    recipientId: string,
    status?: RecommendationStatus,
  ): Promise<Recommendation[]> {
    const query = this.repository.createQueryBuilder('rec');

    query.where('rec.recipient_id = :recipientId', { recipientId });

    if (status) {
      query.andWhere('rec.status = :status', { status });
    }

    query.orderBy('rec.submitted_at', 'DESC', 'NULLS LAST');
    query.addOrderBy('rec.created_at', 'DESC');

    return await query.getMany();
  }

  /**
   * Update recommendation
   */
  async update(id: string, data: Partial<Recommendation>): Promise<void> {
    await this.repository.update(id, data);
  }

  /**
   * Lock recommendation (make it read-only)
   */
  async lockRecommendation(id: string): Promise<void> {
    this.logger.log(`Locking recommendation: ${id}`);
    await this.repository.update(id, {
      isLocked: true,
      status: RecommendationStatus.COMPLETED,
      submittedAt: new Date(),
    });
  }

  /**
   * Count completed recommendations for a recipient
   */
  async countCompleted(recipientId: string): Promise<number> {
    return await this.repository.count({
      where: {
        recipientId,
        status: RecommendationStatus.COMPLETED,
      },
    });
  }

  /**
   * Toggle featured status for recommendation
   */
  async toggleFeatured(id: string, recipientId: string): Promise<Recommendation | null> {
    const recommendation = await this.findById(id);
    if (!recommendation || recommendation.recipientId !== recipientId) {
      throw new Error('Recommendation not found or access denied');
    }

    const newFeaturedStatus = !recommendation.isFeatured;
    await this.repository.update(id, { isFeatured: newFeaturedStatus });
    
    return await this.findById(id);
  }

  /**
   * Check if invitation already has a locked recommendation
   */
  async hasLockedRecommendation(invitationId: string): Promise<boolean> {
    const count = await this.repository.count({
      where: {
        invitationId,
        isLocked: true,
      },
    });
    return count > 0;
  }
}