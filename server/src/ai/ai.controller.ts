import { Body, Controller, Post } from '@nestjs/common';
import { AiService } from './ai.service.js';

@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('improve-message')
  async improveMessage(@Body('message') message: string) {
    const improvedText = await this.aiService.improveMessage(message);
    return {
      success: true,
      improvedText,
    };
  }
}
