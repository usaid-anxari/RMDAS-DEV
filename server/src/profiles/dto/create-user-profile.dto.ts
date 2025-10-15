import { IsString, IsEmail, IsOptional, IsNotEmpty, MinLength, MaxLength, Matches } from 'class-validator';

export class CreateUserProfileDto {
  @IsNotEmpty({ message: 'First name is required' })
  @IsString()
  @MinLength(2, { message: 'First name must be at least 2 characters' })
  @MaxLength(255, { message: 'First name must not exceed 255 characters' })
  firstName: string;

  @IsOptional()
  @IsString()
  @MaxLength(255, { message: 'Last name must not exceed 255 characters' })
  lastName?: string;

  @IsNotEmpty({ message: 'Slug (username) is required' })
  @IsString()
  @MinLength(3, { message: 'Slug must be at least 3 characters long' })
  @MaxLength(30, { message: 'Slug must not exceed 30 characters' })
  @Matches(/^[a-z0-9](?:[a-z0-9-]{1,28}[a-z0-9])$/, {
    message:
      'Slug must contain only lowercase letters, numbers, and hyphens, cannot start or end with a hyphen',
  })
  slug: string;


  @IsOptional()
  @IsString()
  @MaxLength(255, { message: 'Job title must not exceed 255 characters' })
  jobTitle?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255, { message: 'Company name must not exceed 255 characters' })
  companyName?: string;

  @IsOptional()
  @Matches(/^\+[1-9]\d{1,14}$/, {
    message: 'Phone must be in E.164 format (e.g., +12025551234)',
  })
  phone?: string;
}
