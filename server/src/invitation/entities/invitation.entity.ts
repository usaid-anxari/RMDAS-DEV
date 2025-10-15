// src/invitations/entities/invitation.entity.ts
import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum RecipientType {
  USER = 'user',
  COMPANY = 'company',
}

export enum InvitationStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
  EXPIRED = 'expired',
}

export enum RelationshipType {
  PROFESSOR = 'professor',
  MENTOR = 'mentor',
  COLLEAGUE = 'colleague',
  MANAGER = 'manager',
  SUPERVISOR = 'supervisor',
  OTHER = 'other',
}

@Entity('invitations')
export class Invitation {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  // Recipient (user who requested the recommendation) - now uses UUID from profile
  @Column({ name: 'recipient_id', type: 'uuid' })
  recipientId: string;

  @Column({ name: 'recipient_name', type: 'varchar', length: 255 })
  recipientName: string;

  @Column({
    type: 'enum',
    enum: RecipientType,
  })
  recipientType: RecipientType;

  // Recommender details
  @Column({ name: 'recommender_email', type: 'varchar', length: 255 })
  recommenderEmail: string;

  @Column({ name: 'recommender_name', type: 'varchar', length: 255 })
  recommenderName: string;

  @Column({ name: 'recommender_company', type: 'varchar', length: 255, nullable: true })
  recommenderCompany: string;

  @Column({
    type: 'enum',
    enum: RelationshipType,
    default: RelationshipType.OTHER,
  })
  relationship: RelationshipType;

  // Unique invite token
  @Column({ name: 'unique_token', type: 'varchar', length: 100, unique: true })
  token: string;

  // Optional personal message
  @Column({ name: 'personal_message', type: 'text', nullable: true })
  personalMessage: string;

  // Status tracking
  @Column({
    type: 'enum',
    enum: InvitationStatus,
    default: InvitationStatus.PENDING,
  })
  status: InvitationStatus;

  // Expiration (30 days from creation)
  @Column({ name: 'expires_at', type: 'timestamptz' })
  expiresAt: Date;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updatedAt: Date;
}
