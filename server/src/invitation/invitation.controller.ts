// src/invitations/invitations.controller.ts
import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  UseGuards,
  Request,
  HttpStatus,
  HttpCode,
} from '@nestjs/common';
import { InvitationsService } from './invitation.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import {
  CreateInvitationDto,
  InvitationResponseDto,
  InvitationStatsDto,
} from './dto/create-invitation.dto.js';

interface AuthenticatedRequest {
  user: {
    auth0Id: string;
    email?: string;
  };
}

@Controller('invitations')
export class InvitationsController {
  constructor(private readonly invitationsService: InvitationsService) {}

  /**
   * POST /api/invitations/send
   * Create and send a new invitation
   */
  @Post('send')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.CREATED)
  async sendInvitation(
    @Body() createInvitationDto: CreateInvitationDto,
    @Request() req: AuthenticatedRequest,
  ): Promise<{
    success: boolean;
    message: string;
    data: InvitationResponseDto;
  }> {
    // Get authenticated user ID
    const recipientId = req.user.auth0Id;
    const requesterEmail = req.user.email || 'developer15246@gmail.com';

    const invitation = await this.invitationsService.create(
      createInvitationDto,
      recipientId,
      requesterEmail,
    );

    return {
      success: true,
      message: 'Invitation sent successfully',
      data: invitation,
    };
  }

  /**
   * GET /api/invitations
   * Get all invitations for authenticated user
   */
  @Get('/all')
  @UseGuards(JwtAuthGuard)
  async findAll(@Request() req: AuthenticatedRequest): Promise<{
    success: boolean;
    data: InvitationResponseDto[];
  }> {
    console.log('User from JWT:', req.user);
    const recipientId = req.user.auth0Id;
    console.log('Recipient ID:', recipientId);

    const invitations =
      await this.invitationsService.findAllByRecipient(recipientId);

    return {
      success: true,
      data: invitations,
    };
  }

  /**
   * GET /api/invitations/stats
   * Get invitation statistics for dashboard
   */
  @Get('stats')
  @UseGuards(JwtAuthGuard)
  async getStats(@Request() req: AuthenticatedRequest): Promise<{
    success: boolean;
    data: InvitationStatsDto;
  }> {
    const recipientId = req.user.auth0Id;
    const stats = await this.invitationsService.getStats(recipientId);

    return {
      success: true,
      data: stats,
    };
  }

  /**
   * GET /api/invitations/token/:token
   * Get invitation details by token (for recommender)
   * This route is PUBLIC - no auth needed
   */
  @Get('token/:token')
  async findByToken(@Param('token') token: string): Promise<{
    success: boolean;
    data: {
      id: string;
      recipientName: string;
      recommenderName: string;
      relationship: string;
      personalMessage?: string;
      expiresAt: Date;
    };
  }> {
    const invitation = await this.invitationsService.findByToken(token);

    return {
      success: true,
      data: {
        id: invitation.id,
        recipientName: invitation.recipientName,
        recommenderName: invitation.recommenderName,
        relationship: invitation.relationship,
        personalMessage: invitation.personalMessage,
        expiresAt: invitation.expiresAt,
      },
    };
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(
    @Param('id') id: string,
    @Request() req: AuthenticatedRequest,
  ): Promise<void> {
    const recipientId = req.user.auth0Id;
    await this.invitationsService.remove(id, recipientId);
  }
}
