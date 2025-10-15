import { Entity, Column, PrimaryColumn, CreateDateColumn, UpdateDateColumn, Index } from 'typeorm';

@Entity('company_profiles')
@Index(['ownerType', 'ownerId'])  
export class CompanyProfile {
  @PrimaryColumn({ type: 'varchar', length: 255 })
  auth0Id: string;

  @Column({ type: 'varchar', length: 50, default: 'company' })
  ownerType: string;

  @Column({ type: 'uuid' })
  ownerId: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  companyName: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  email: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  phone: string;

  @Column({  type: 'text', nullable: true })
  address: string;

  @Column({  type: 'varchar', length: 255, nullable: true })
  website: string;

  @Column({  type: 'varchar', length: 255, unique: true })
  slug: string;

  @Column({  type: 'boolean', default: false })
  businessProfileCompleted: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
