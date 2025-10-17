// src/profiles/profiles.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProfilesController } from './profiles.controller.js';
import { ProfilesService } from './profiles.service.js';
import { UserProfile } from './entities/user-profile.entity.js';
import { CompanyProfile } from './entities/company-profile.entity.js';
import { AuthModule } from '../auth/auth.module.js';
import { ConfigModule } from '@nestjs/config';
import { RecommendationsRepository } from '../recommendations/recommendation.repository.js';
import { Recommendation } from '../recommendations/entity/recommendation.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([UserProfile, CompanyProfile, Recommendation]),
  ConfigModule,
  AuthModule,
],
  controllers: [ProfilesController],
  providers: [ProfilesService, RecommendationsRepository],
  exports: [ProfilesService],
})
export class ProfilesModule {}
