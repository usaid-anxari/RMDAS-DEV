// src/recommendations/dto/get-context-response.dto.ts
export class GetContextResponseDto {
  recipientName: string;
  recipientType: string; // 'user' or 'company'
  recommenderName: string;
  relationship: string;
  personalMessage?: string;
  expiresAt: Date;

  constructor(partial: Partial<GetContextResponseDto>) {
    Object.assign(this, partial);
  }
}

import {
  IsString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
  MinLength,
  IsBoolean,
} from 'class-validator';

export class ImproveTextDto {
  @IsString()
  @IsNotEmpty({ message: 'Content is required' })
  @MinLength(10, { message: 'Content too short (minimum 10 characters)' })
  @MaxLength(5000, { message: 'Content too long (maximum 5000 characters)' })
  content: string;
}

export class ImproveTextResponseDto {
  improvedText: string;
  changes: string[];
  originalLength: number;
  improvedLength: number;

  constructor(partial: Partial<ImproveTextResponseDto>) {
    Object.assign(this, partial);
  }
}

// src/recommendations/dto/submit-recommendation.dto.ts

export class SubmitRecommendationDto {
  @IsString()
  @IsNotEmpty({ message: 'Invitation token is required' })
  token: string;

  @IsString()
  @IsNotEmpty({ message: 'Recommendation content is required' })
  @MinLength(30, {
    message: 'Recommendation is too short (minimum 30 characters)',
  })
  @MaxLength(5000, {
    message: 'Recommendation is too long (maximum 5000 characters)',
  })
  content: string;

  @IsString()
  @IsOptional()
  @MaxLength(255)
  recommenderPosition?: string;

  @IsString()
  @IsOptional()
  @MaxLength(100)
  recommendationType?: string;

  @IsString()
  @IsOptional()
  signatureType?: string;

  @IsString()
  @IsOptional()
  signatureData?: string; // Base64 encoded signature image or typed text

  @IsBoolean()
  @IsNotEmpty({ message: 'Consent is required' })
  consent: boolean; // User must check "I consent to submit"
}

export class SubmitRecommendationResponseDto {
  id: string;
  recipientId: string;
  recommenderName: string;
  status: string;
  isLocked: boolean;
  submittedAt: Date;
  message: string;

  constructor(partial: Partial<SubmitRecommendationResponseDto>) {
    Object.assign(this, partial);
  }
}

// src/recommendations/dto/recommendation-preview.dto.ts
export class RecommendationPreviewDto {
  recipientName: string;
  recommenderName: string;
  recommenderPosition?: string;
  content: string;
  signatureType: string;
  signatureData?: string;
  date: Date;

  constructor(partial: Partial<RecommendationPreviewDto>) {
    Object.assign(this, partial);
  }
}
