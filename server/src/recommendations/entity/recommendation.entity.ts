// src/recommendations/entities/recommendation.entity.ts
import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum RecommendationStatus {
  DRAFT = 'draft',
  COMPLETED = 'completed',
}

export enum SignatureType {
  DRAWN = 'drawn',
  TYPED = 'typed',
  NONE = 'none',
}

@Entity('recommendations')
export class Recommendation {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  // Links to invitation
  @Column({ name: 'invitation_id', type: 'uuid' })
  invitationId: string;

  // Recipient who receives this recommendation
  @Column({ name: 'recipient_id', type: 'uuid' })
  recipientId: string;

  // Recommender info (from invitation)
  @Column({ name: 'recommender_name', type: 'varchar', length: 255 })
  recommenderName: string;

  @Column({ name: 'recommender_email', type: 'varchar', length: 255 })
  recommenderEmail: string;

  @Column({
    name: 'recommender_position',
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  recommenderPosition: string;

  @Column({
    name: 'recommendation_type',
    type: 'varchar',
    length: 100,
    nullable: true,
    default: 'job',
  })
  recommendationType: string;

  // The actual recommendation letter content
  @Column({ type: 'text' })
  content: string;

  // E-signature data
  @Column({ name: 'signature_data', type: 'text', nullable: true })
  signatureData: string;

  @Column({
    name: 'signature_type',
    type: 'enum',
    enum: SignatureType,
    default: SignatureType.NONE,
  })
  signatureType: SignatureType;

  // Lock status - once locked, cannot be edited
  @Column({ name: 'is_locked', type: 'boolean', default: false })
  isLocked: boolean;

  // Status
  @Column({
    type: 'enum',
    enum: RecommendationStatus,
    default: RecommendationStatus.DRAFT,
  })
  status: RecommendationStatus;

  // PDF URL (generated after submission)
  @Column({ name: 'pdf_url', type: 'varchar', length: 500, nullable: true })
  pdfUrl: string;

  // When it was submitted
  @Column({ name: 'submitted_at', type: 'timestamptz', nullable: true })
  submittedAt: Date;

  // Featured status for public profiles
  @Column({ name: 'is_featured', type: 'boolean', default: false })
  isFeatured: boolean;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updatedAt: Date;
}

export class RecommendationResponseDto {
  id: string;
  invitationId: string;
  recipientName: string;
  recommenderName: string;
  recommenderEmail: string;
  recommenderPosition?: string;
  contentPreview: string;
  status: string;
  isLocked: boolean;
  signatureType: string;
  pdfUrl?: string;
  submittedAt?: Date;
  createdAt: Date;
}

export class RecommenderDashboardDto {
  id: string;
  forPerson: string; // Recipient name
  relationship: string;
  contentPreview: string;
  submittedAt: Date;
  status: string;
}
