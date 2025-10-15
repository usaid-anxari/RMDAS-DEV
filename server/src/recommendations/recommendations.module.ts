// src/recommendations/recommendations.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { Recommendation } from './entity/recommendation.entity.js';
import { InvitationsModule } from '../invitation/invitation.module.js';
import { ProfilesModule } from '../profiles/profiles.module.js';
import { RecommendationsController } from './recommendations.controller.js';
import { RecommendationsService } from './recommendations.service.js';
import { RecommendationsRepository } from './recommendation.repository.js';
import { AiService } from '../ai/ai.service.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([Recommendation]),
    ConfigModule,
    InvitationsModule, // Import to access InvitationsRepository
    ProfilesModule, // Import to access ProfilesService
  ],
  controllers: [RecommendationsController],
  providers: [RecommendationsService, RecommendationsRepository, AiService],
  exports: [RecommendationsService, RecommendationsRepository],
})
export class RecommendationsModule {}
