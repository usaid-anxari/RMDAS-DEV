import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUserProfileDto } from './dto/create-user-profile.dto.js';
import { CreateCompanyProfileDto } from './dto/create-company-profile.dto.js';
import { AccountType } from './dto/complete-onboarding.dto.js';
import { UserProfile } from '../profiles/entities/user-profile.entity.js';
import { CompanyProfile } from '../profiles/entities/company-profile.entity.js';
import { CheckProfileExistsResult, FoundProfile } from './profiles.interfaces.js';
import {
  assertValidSlugOrThrow,
  isReservedSlug,
  normalizeSlug,
} from './profiles.utils.js';
import { randomUUID } from 'crypto';

@Injectable()
export class ProfilesService {
  constructor(
    @InjectRepository(UserProfile)
    private readonly userRepo: Repository<UserProfile>,
    @InjectRepository(CompanyProfile)
    private readonly companyRepo: Repository<CompanyProfile>,
  ) {}

  // -------------------------------
  // Internal helpers
  // -------------------------------

  private async slugExistsGlobal(slug: string): Promise<boolean> {
    const user = await this.userRepo.findOne({ where: { slug } });
    if (user) return true;
    const company = await this.companyRepo.findOne({ where: { slug } });
    return !!company;
  }

  private normalizeAndValidateSlugOrThrow(raw: string): string {
    const slug = normalizeSlug((raw ?? '').trim());
    try {
      assertValidSlugOrThrow(slug);
    } catch (e) {
      throw new BadRequestException((e as Error).message);
    }
    if (isReservedSlug(slug)) {
      throw new ConflictException(
        'This slug is reserved. Please choose another.',
      );
    }
    return slug;
  }

  // -------------------------------
  // Public API
  // -------------------------------

  /**
   * Check if the current Auth0 account already has a profile (user or company).
   * Uses 'auth0Id' as PK in both tables.
   */
  async checkProfileExists(auth0Id: string): Promise<CheckProfileExistsResult> {
    const user = await this.userRepo.findOne({ where: { auth0Id } });
    if (user) return { exists: true, type: 'user', id: user.auth0Id };

    const company = await this.companyRepo.findOne({ where: { auth0Id } });
    if (company) return { exists: true, type: 'company', id: company.auth0Id };

    return { exists: false };
  }

  /**
   * Create a user profile.
   * - Email comes from JWT (tokenEmail), NOT from client body.
   * - Slug is client-provided and must be globally unique.
   * - PK 'auth0Id' is the Auth0 subject; also used as ownerId for now.
   */
  async createUserProfile(
    data: CreateUserProfileDto,
    auth0Id: string,
    tokenEmail?: string,
  ): Promise<UserProfile> {
    const exist = await this.checkProfileExists(auth0Id);
    if (exist.exists) {
      throw new ConflictException(
        `Profile already exists for this account (${exist.type}).`,
      );
    }

    const email = (tokenEmail ?? '').trim().toLowerCase();
    if (!email) throw new BadRequestException('Email missing from token.');

    const firstName = (data.firstName ?? '').trim();
    if (!firstName) throw new BadRequestException('First name is required.');

    const lastName = (data.lastName ?? null)?.trim() || null;
    const jobTitle = (data.jobTitle ?? null)?.trim() || null;
    const companyName = (data.companyName ?? null)?.trim() || null;
    const phone = data.phone ?? null;

    const slug = this.normalizeAndValidateSlugOrThrow(data.slug);
    if (await this.slugExistsGlobal(slug)) {
      throw new ConflictException('Slug already taken.');
    }

    const entity = this.userRepo.create({
      auth0Id,
      ownerType: 'user',
      ownerId: randomUUID(),
      firstName,
      lastName,
      companyName,
      jobTitle,
      email,
      phone,
      slug,
    } as import('typeorm').DeepPartial<UserProfile>);

    try {
      return await this.userRepo.save(entity);
    } catch (err) {
      if (/duplicate key|unique constraint/i.test(String(err))) {
        // Could be slug or email (both unique) or auth0Id PK
        throw new ConflictException(
          'Duplicate key: slug/email/auth0Id already exists.',
        );
      }
      throw err;
    }
  }

  /**
   * Create a company profile.
   * - Email from JWT (optional store).
   * - Slug client-provided and globally unique.
   * - PK 'auth0Id' = Auth0 subject; also used as ownerId for now.
   */
  async createCompanyProfile(
    data: CreateCompanyProfileDto,
    auth0Id: string,
    tokenEmail?: string,
  ): Promise<CompanyProfile> {
    const exist = await this.checkProfileExists(auth0Id);
    if (exist.exists) {
      throw new ConflictException(
        `Profile already exists for this account (${exist.type}).`,
      );
    }

    const email = (tokenEmail ?? null)?.trim().toLowerCase() || null;

    const companyName = (data.companyName ?? '').trim();
    if (!companyName)
      throw new BadRequestException('Company name is required.');

    const phone = data.phone ?? null;
    const address = (data.address ?? null)?.trim() || null;
    const website = (data.website ?? null)?.trim() || null;

    const slug = this.normalizeAndValidateSlugOrThrow(data.slug);
    if (await this.slugExistsGlobal(slug)) {
      throw new ConflictException('Slug already taken.');
    }

    const entity = this.companyRepo.create({
      auth0Id,
      ownerType: 'company',
      ownerId: randomUUID(),
      companyName,
      email,
      phone,
      address,
      website,
      slug,
    } as import('typeorm').DeepPartial<CompanyProfile>);

    try {
      return await this.companyRepo.save(entity);
    } catch (err) {
      if (/duplicate key|unique constraint/i.test(String(err))) {
        // Could be slug unique or PK auth0Id (email isn't unique here)
        throw new ConflictException(
          'Duplicate key: slug/auth0Id already exists.',
        );
      }
      throw err;
    }
  }

  /**
   * Fetch whichever profile is tied to the given Auth0 account.
   */
  async findProfileByAuth0Id(
    auth0Id: string,
  ): Promise<FoundProfile<UserProfile | CompanyProfile> | null> {
    const user = await this.userRepo.findOne({ where: { auth0Id } });
    if (user) return { type: 'user', profile: user };

    const company = await this.companyRepo.findOne({ where: { auth0Id } });
    if (company) return { type: 'company', profile: company };

    return null;
  }

  /**
   * Resolve a profile by slug. If type provided, restrict to that table.
   */
  async findBySlug(
    slugRaw: string,
    type?: AccountType,
  ): Promise<FoundProfile<UserProfile | CompanyProfile>> {
    const slug = normalizeSlug((slugRaw ?? '').trim());
    if (!slug) throw new NotFoundException('Profile not found.');

    if (type === AccountType.USER) {
      const user = await this.userRepo.findOne({ where: { slug } });
      if (!user) throw new NotFoundException('User not found.');
      return { type: 'user', profile: user };
    }

    if (type === AccountType.COMPANY) {
      const company = await this.companyRepo.findOne({ where: { slug } });
      if (!company) throw new NotFoundException('Company not found.');
      return { type: 'company', profile: company };
    }

    const user = await this.userRepo.findOne({ where: { slug } });
    if (user) return { type: 'user', profile: user };

    const company = await this.companyRepo.findOne({ where: { slug } });
    if (company) return { type: 'company', profile: company };

    throw new NotFoundException('Profile not found.');
  }
}
