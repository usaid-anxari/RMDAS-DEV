import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, ExtractJwt } from 'passport-jwt';
import { passportJwtSecret } from 'jwks-rsa';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private configService: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      
      // Dynamic JWKS - fetches Auth0's public keys automatically
      secretOrKeyProvider: passportJwtSecret({
        cache: true,
        rateLimit: true,
        jwksRequestsPerMinute: 5,
        jwksUri: `https://${configService.get('auth.domain')}/.well-known/jwks.json`,
      }),

      audience: configService.get('auth.audience'),
      issuer: configService.get('auth.issuer'),
      algorithms: ['RS256'],
    });
  }

  async validate(payload: any) {
    // Validate required fields in JWT payload
    if (!payload || !payload.sub) {
      throw new UnauthorizedException('Invalid token payload');
    }

    // Return user object that will be attached to request
    return {
      auth0Id: payload.sub,
      email: payload.email,
    };
  }
}
