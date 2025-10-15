import { Injectable, InternalServerErrorException } from '@nestjs/common';
import Groq from 'groq-sdk';

@Injectable()
export class AiService {
  private groq: Groq;

  constructor() {
    this.groq = new Groq({
      apiKey: process.env.GROQ_API_KEY,
    });
  }

  async improveMessage(message: string): Promise<string> {
    if (!message || message.trim().length === 0) {
      throw new InternalServerErrorException('Message cannot be empty');
    }

    const prompt = `
You are an expert writing assistant.

Improve the text below for clarity, grammar, and tone.
Make it sound polite, respectful, and suitable for a recommendation request or academic communication.
act as a professional writing assistant and well-educated English speaker.
Keep meaning intact. Return only the improved version.

Examples:
- "pls write recommedation for me" → "Could you please write a recommendation for me?"
- "i hope you doing good i need favor" → "I hope you're doing well. I’d like to ask a small favor."
- "i m apply for job need your recommendation" → "I’m applying for a position and would appreciate your recommendation."

Text: """${message}"""
`;

    try {
      const response = await this.groq.chat.completions.create({
        model: 'openai/gpt-oss-20b',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.6,
      });

      return response.choices[0].message.content?.trim() || message;
    } catch (error) {
      console.error('Groq AI Error:', error);
      throw new InternalServerErrorException('Failed to improve message');
    }
  }
}
