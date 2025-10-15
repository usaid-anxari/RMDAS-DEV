import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module.js';
import { ProfilesModule } from './profiles/profiles.module.js';
import authConfig from './config/auth.config.js';
import { AppController } from './app.controller.js';
import { UserProfile } from './profiles/entities/user-profile.entity.js';
import { CompanyProfile } from './profiles/entities/company-profile.entity.js';
import { Invitation } from './invitation/entities/invitation.entity.js';
import { Recommendation } from './recommendations/entity/recommendation.entity.js';
import { SnakeNamingStrategy } from 'typeorm-naming-strategies';

// ESM-safe __dirname
import { fileURLToPath } from 'url';
import path from 'path';

import { RecommendationsModule } from './recommendations/recommendations.module.js';
import { InvitationsModule } from './invitation/invitation.module.js';
import { AiModule } from './ai/ai.module.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [authConfig],
    }),

    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get<string>('DB_HOST'),
        port: config.get<number>('DB_PORT'),
        username: config.get<string>('DB_USERNAME'),
        password: config.get<string>('DB_PASSWORD'),
        database: config.get<string>('DB_NAME'),
        entities: [UserProfile, CompanyProfile, Invitation, Recommendation],
        synchronize: false,
        migrationsRun: false,
        migrations: [path.join(__dirname, 'migrations/*.js')],
        namingStrategy: new SnakeNamingStrategy(),
      }),
    }),

    AuthModule,
    ProfilesModule,
    InvitationsModule,
    RecommendationsModule,
    AiModule,
  ],
  controllers: [AppController],
})
export class AppModule {}
