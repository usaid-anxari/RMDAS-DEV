// src/recommendations/recommendations.controller.ts
import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  HttpCode,
  HttpStatus,
  UsePipes,
  ValidationPipe,
  UseGuards,
  Request,
} from '@nestjs/common';
import { RecommendationsService } from './recommendations.service.js';
import { SubmitRecommendationDto } from './dto/recommendas.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';

@Controller('recommendations')
@UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
export class RecommendationsController {
  constructor(
    private readonly recommendationsService: RecommendationsService,
  ) {}

  @Get('context/:token')
  @HttpCode(HttpStatus.OK)
  async getWritingContext(@Param('token') token: string) {
    try {
      const context =
        await this.recommendationsService.getWritingContext(token);

      return {
        success: true,
        data: context,
      };
    } catch (error) {
      return {
        success: false,
        message: error.message,
        statusCode: error.status || 400,
      };
    }
  }

  /**
   * =================================================================
   * ENDPOINT 2: Improve Text with AI
   * =================================================================
   * URL: POST /api/recommendations/improve
   * Auth: PUBLIC (no auth required)
   *
   * When: Recommender clicks "Improve with AI" button
   * Body: { content: "text to improve" }
   * Returns: { improvedText, changes: [] }
   *
   * Frontend call example:
   * ```javascript
   * const response = await fetch('/api/recommendations/improve', {
   *   method: 'POST',
   *   headers: { 'Content-Type': 'application/json' },
   *   body: JSON.stringify({ content: letterText })
   * });
   * const { improvedText, changes } = await response.json();
   * ```
   */
  // @Post('improve')
  // @HttpCode(HttpStatus.OK)
  // async improveText(@Body() dto: ImproveTextDto) {
  //   try {
  //     const result = await this.recommendationsService.improveText(dto);

  //     return {
  //       success: true,
  //       data: result,
  //       message: 'Text improved successfully',
  //     };
  //   } catch (error) {
  //     return {
  //       success: false,
  //       message: error.message || 'Failed to improve text',
  //       statusCode: error.status || 400,
  //     };
  //   }
  // }

  /**
   * =================================================================
   * ENDPOINT 3: Submit Recommendation
   * =================================================================
   * URL: POST /api/recommendations/submit
   * Auth: PUBLIC (no auth required, validated by token)
   *
   * When: Recommender clicks "Submit & Lock" button
   * Body: {
   *   token,
   *   content,
   *   recommenderPosition?,
   *   signatureType?,
   *   signatureData?,
   *   consent
   * }
   *
   * Frontend call example:
   * ```javascript
   * const response = await fetch('/api/recommendations/submit', {
   *   method: 'POST',
   *   headers: { 'Content-Type': 'application/json' },
   *   body: JSON.stringify({
   *     token: 'abc123',
   *     content: finalText,
   *     recommenderPosition: 'Professor',
   *     signatureType: 'drawn',
   *     signatureData: base64Signature,
   *     consent: true
   *   })
   * });
   * ```
   */
  @Post('submit')
  @HttpCode(HttpStatus.CREATED)
  async submitRecommendation(@Body() dto: SubmitRecommendationDto) {
    try {
      const result =
        await this.recommendationsService.submitRecommendation(dto);

      return {
        success: true,
        data: result,
        message: 'Recommendation submitted successfully! Thank you.',
      };
    } catch (error) {
      return {
        success: false,
        message: error.message,
        statusCode: error.status || 400,
      };
    }
  }

  @UseGuards(JwtAuthGuard)
  @Post(':id/feature')
  @HttpCode(HttpStatus.OK)
  async toggleFeatured(
    @Param('id') id: string,
    @Request() req: any,
  ) {
    try {
      const auth0Id = req.user?.auth0Id;
      if (!auth0Id) {
        return {
          success: false,
          message: 'Authentication required',
          statusCode: 401,
        };
      }

      const result = await this.recommendationsService.toggleFeatured(id, auth0Id);
      return {
        success: true,
        data: result,
        message: result.isFeatured ? 'Recommendation featured' : 'Recommendation unfeatured',
      };
    } catch (error) {
      return {
        success: false,
        message: error.message,
        statusCode: error.status || 400,
      };
    }
  }

  @UseGuards(JwtAuthGuard)
  @Get('my-recommendations')
  @HttpCode(HttpStatus.OK)
  async getMyRecommendations(@Request() req: any) {
    try {
      const auth0Id = req.user?.auth0Id;
      if (!auth0Id) {
        return {
          success: false,
          message: 'Authentication required',
          statusCode: 401,
        };
      }

      const recommendations = await this.recommendationsService.getRecommendationsForUser(auth0Id);
      
      return {
        success: true,
        data: recommendations,
      };
    } catch (error) {
      return {
        success: false,
        message: error.message,
        statusCode: error.status || 400,
      };
    }
  }
}

/**
 * =================================================================
 * HOW TO TEST THESE ENDPOINTS
 * =================================================================
 *
 * 1. Using Postman/Thunder Client:
 *
 * TEST 1: Get Context
 * GET http://localhost:3000/api/recommendations/context/abc123
 *
 * Expected Response:
 * {
 *   "success": true,
 *   "data": {
 *     "recipientName": "Ali Hassan",
 *     "recipientType": "user",
 *     "recommenderName": "Dr. Khan",
 *     "relationship": "professor",
 *     "personalMessage": "Please write...",
 *     "expiresAt": "2025-11-10T..."
 *   }
 * }
 *
 *
 * TEST 2: Improve Text
 * POST http://localhost:3000/api/recommendations/improve
 * Body (JSON):
 * {
 *   "content": "i have know Ali for past two years he is good student"
 * }
 *
 * Expected Response:
 * {
 *   "success": true,
 *   "data": {
 *     "improvedText": "I have known Ali for the past two years. He is a good student.",
 *     "changes": ["Fixed capitalization", "Improved punctuation"],
 *     "originalLength": 57,
 *     "improvedLength": 63
 *   }
 * }
 *
 *
 * TEST 3: Submit Recommendation
 * POST http://localhost:3000/api/recommendations/submit
 * Body (JSON):
 * {
 *   "token": "abc123",
 *   "content": "I have known Ali Hassan for the past two years...",
 *   "recommenderPosition": "Professor of Computer Science",
 *   "signatureType": "typed",
 *   "signatureData": "Dr. M. Khan",
 *   "consent": true
 * }
 *
 * Expected Response:
 * {
 *   "success": true,
 *   "data": {
 *     "id": "uuid-here",
 *     "recipientId": "recipient-uuid",
 *     "recommenderName": "Dr. Khan",
 *     "status": "completed",
 *     "isLocked": true,
 *     "submittedAt": "2025-10-11T...",
 *     "message": "Recommendation submitted successfully!"
 *   }
 * }
 *
 * =================================================================
 */
