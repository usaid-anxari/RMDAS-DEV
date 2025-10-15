import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  UnauthorizedException,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';

@Catch(UnauthorizedException)
export class JwtExceptionFilter implements ExceptionFilter {
  catch(exception: UnauthorizedException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    const status = HttpStatus.UNAUTHORIZED;
    const exceptionResponse: any = exception.getResponse();

    // Determine error message based on exception
    let message = 'Authentication failed';
    
    if (typeof exceptionResponse === 'object' && exceptionResponse.message) {
      message = exceptionResponse.message;
    } else if (typeof exceptionResponse === 'string') {
      message = exceptionResponse;
    }

    // Check for specific JWT errors
    if (exception.message.includes('jwt expired')) {
      message = 'Token has expired';
    } else if (exception.message.includes('jwt malformed')) {
      message = 'Invalid token format';
    } else if (exception.message.includes('No auth token')) {
      message = 'No authentication token provided';
    }

    response.status(status).json({
      statusCode: status,
      message: message,
      error: 'Unauthorized',
      timestamp: new Date().toISOString(),
    });
  }
}
