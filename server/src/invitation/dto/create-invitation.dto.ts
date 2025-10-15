import {
  IsEmail,
  IsString,
  IsEnum,
  IsOptional,
  MinLength,
  MaxLength,
  IsNotEmpty,
} from 'class-validator';
import { RelationshipType } from '../entities/invitation.entity.js';

export class CreateInvitationDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  @MaxLength(255)
  recommenderName: string;

  @IsEmail()
  @IsNotEmpty()
  recommenderEmail: string;

  @IsString()
  @IsOptional()
  @MaxLength(255)
  recommenderCompany?: string;

  @IsEnum(RelationshipType)
  relationship: RelationshipType;

  @IsString()
  @IsOptional()
  @MaxLength(1000)
  personalMessage?: string;
}

export class InvitationResponseDto {
  id: string;
  recipientId: string;
  recipientType: string;
  recommenderName: string;
  recommenderEmail: string;
  recommenderCompany?: string;
  relationship: string;
  personalMessage?: string;
  status: string;
  token: string;
  expiresAt: Date;
  createdAt: Date;
  inviteLink: string;
  hasRecommendation: boolean;
  recommendation?: {
    id: string;
    status: string;
    submittedAt: Date;
    contentPreview: string;
  };
}

export class InvitationStatsDto {
  totalInvites: number;
  completedInvites: number;
  pendingInvites: number;
  expiredInvites: number;
}

export class InvitationPreviewDto {
  recipientName: string;
  recipientType: string;
  recommenderName: string;
  recommenderEmail: string;
  relationship: string;
  personalMessage?: string;
  expiresAt: Date;
  status: string;
  requiresAuth: boolean;
  alreadyCompleted: boolean;
}
