// ============================================
// FILE: src/profiles/profiles.controller.ts (REWRITTEN)
// ============================================
import {
  Body,
  Controller,
  Get,
  HttpCode,
  NotFoundException,
  Post,
  Request,
  UseGuards,
  HttpException,
  HttpStatus,
  ConflictException,
  Param,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ProfilesService } from './profiles.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import {
  AccountType,
  CompleteOnboardingDto,
} from './dto/complete-onboarding.dto.js';
import {
  toPrivateCompanyResponse,
  toPrivateUserResponse,
  toPublicCompanyResponse,
  toPublicUserResponse,
} from './profiles.presenter.js';
import { RecommendationsRepository } from '../recommendations/recommendation.repository.js';

@Controller() // ← REMOVED 'api' prefix (relies on global prefix)
export class ProfilesController {
  constructor(
    private readonly profilesService: ProfilesService,
    private readonly configService: ConfigService,
    private readonly recommendationsRepo: RecommendationsRepository,
  ) {}

  /**
   * Fetch user info from Auth0 userinfo endpoint
   */
  private async fetchUserInfo(authHeader: string): Promise<{ email?: string }> {
    try {
      const domain = this.configService.get<string>('auth.domain');
      if (!domain) {
        throw new HttpException(
          'Auth domain not configured',
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }

      const response = await fetch(`https://${domain}/userinfo`, {
        headers: { Authorization: authHeader },
      });

      if (!response.ok) {
        throw new HttpException(
          'Failed to fetch user info from Auth0',
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }

      return await response.json();
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        'Network error while fetching user info',
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }
  }

  /**
   * POST /api/profile/complete-onboarding
   * Protected - requires JWT authentication
   * Creates user or company profile based on accountType
   */
  @UseGuards(JwtAuthGuard)
  @Post('profile/complete-onboarding')
  @HttpCode(201)
  async completeOnboarding(
    @Body() dto: CompleteOnboardingDto,
    @Request() req: any,
  ) {
    const auth0Id: string = req.user?.auth0Id as string;
    const authHeader: string | undefined = req.headers?.authorization as string ;

    if (!auth0Id) {
      throw new HttpException(
        'Missing user authentication',
        HttpStatus.UNAUTHORIZED,
      );
    }

    if (!authHeader) {
      throw new HttpException(
        'Missing Authorization header',
        HttpStatus.UNAUTHORIZED,
      );
    }

    // Check if profile already exists
    const existingProfile =
      await this.profilesService.checkProfileExists(auth0Id);
    if (existingProfile.exists) {
      throw new ConflictException(
        `You have already completed onboarding as a ${existingProfile.type}.`,
      );
    }

    // Fetch email from Auth0
    const userInfo = await this.fetchUserInfo(authHeader);
    const tokenEmail: string | undefined = userInfo?.email;

    // Create profile based on account type
    if (dto.accountType === AccountType.USER) {
      if (!tokenEmail) {
        throw new HttpException(
          'Email is required for user onboarding',
          HttpStatus.BAD_REQUEST,
        );
      }
      const created = await this.profilesService.createUserProfile(
        dto.profileData as any,
        auth0Id,
        tokenEmail,
      );
      return {
        message: 'User profile created successfully',
        type: 'user',
        profile: toPrivateUserResponse(created),
      };
    } else {
      const created = await this.profilesService.createCompanyProfile(
        dto.profileData as any,
        auth0Id,
        tokenEmail, // Optional for companies
      );
      return {
        message: 'Company profile created successfully',
        type: 'company',
        profile: toPrivateCompanyResponse(created),
      };
    }
  }

  /**
   * GET /api/profile/me
   * Protected - returns full profile including private fields
   */
  @UseGuards(JwtAuthGuard)
  @Get('profile/me')
  @HttpCode(200)
  async getMyProfile(@Request() req: any) {
    const auth0Id: string = req.user?.auth0Id;
    if (!auth0Id) {
      throw new HttpException(
        'Missing user authentication',
        HttpStatus.UNAUTHORIZED,
      );
    }

    const found = await this.profilesService.findProfileByAuth0Id(auth0Id);
    if (!found) {
      throw new NotFoundException(
        'Profile not found. Please complete onboarding first.',
      );
    }

    if (found.type === 'user') {
      return {
        type: 'user',
        profile: toPrivateUserResponse(found.profile as any),
      };
    }
    return {
      type: 'company',
      profile: toPrivateCompanyResponse(found.profile as any),
    };
  }

  /**
   * GET /api/user/:slug
   * Public - returns user profile with public fields only
   */
  @Get('user/:slug')
  @HttpCode(200)
  async getUserPublicProfile(@Param('slug') slug: string) {
    // Validate slug
    if (!slug || slug.trim() === '') {
      throw new NotFoundException('Slug is required');
    }

    // Sanitize slug (prevent injection)
    const sanitizedSlug = slug.trim().toLowerCase();

    // Find profile by slug
    const found = await this.profilesService.findBySlug(sanitizedSlug, AccountType.USER);
    if (!found || !found.profile) {
      throw new NotFoundException('User profile not found');
    }

    const userProfile = found.profile as any;

    // Get featured recommendations for user (max 1, only completed)
    const allRecommendations = await this.recommendationsRepo.findByRecipientId(
      userProfile.ownerId,
    );
    console.log(`Remation : ${JSON.stringify(allRecommendations)}`);
    
    const featured = allRecommendations
      .filter((r) => (r as any).isFeatured === true && r.status === 'completed')
      .slice(0, 1);

    return {
      type: 'user',
      profile: toPublicUserResponse(userProfile, featured[0]),
    };
  }

  /**
   * GET /api/company/:slug
   * Public - returns company profile with public fields only
   */
  @Get('company/:slug')
  @HttpCode(200)
  async getCompanyPublicProfile(@Param('slug') slug: string) {
    // Validate slug
    if (!slug || slug.trim() === '') {
      throw new NotFoundException('Slug is required');
    }

    // Sanitize slug (prevent injection)
    const sanitizedSlug = slug.trim().toLowerCase();

    // Find profile by slug
    const found = await this.profilesService.findBySlug(
      sanitizedSlug,
      AccountType.COMPANY,
    );
    if (!found || !found.profile) {
      throw new NotFoundException('Company profile not found');
    }

    const companyProfile = found.profile as any;

    // Get featured recommendations for company (max 3, only completed)
    const allRecommendations = await this.recommendationsRepo.findByRecipientId(
      companyProfile.ownerId,
    );

    const featured = allRecommendations
      .filter((r) => (r as any).isFeatured === true && r.status === 'completed')
      .slice(0, 3);

    return {
      type: 'company',
      profile: toPublicCompanyResponse(companyProfile, featured),
    };
  }

  /**
   * GET /api/dashboard
   * Protected - returns dashboard data for authenticated user
   */
  @UseGuards(JwtAuthGuard)
  @Get('dashboard')
  @HttpCode(200)
  async getDashboard(@Request() req: any) {
    const auth0Id = req.user?.auth0Id;
    
    const profile = await this.profilesService.findProfileByAuth0Id(auth0Id);
    if (!profile) {
      return {
        success: true,
        data: {
          invitations: [],
          recommendations: [],
          stats: {
            totalInvites: 0,
            completedInvites: 0,
            pendingInvites: 0,
            expiredInvites: 0,
          },
          message: 'No recommendations yet.',
        },
      };
    }

    return {
      success: true,
      data: {
        profile: {
          type: profile.type,
          name:
            profile.type === 'user'
              ? `${(profile.profile as any).firstName} ${(profile.profile as any).lastName}`.trim()
              : (profile.profile as any).companyName,
          slug: (profile.profile as any).slug,
        },
        message: 'Welcome to your dashboard!',
      },
    };
  }
}
