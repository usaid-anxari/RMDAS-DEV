import { IsString, IsEmail, IsOptional, IsNotEmpty, MinLength, MaxLength, Matches, IsUrl } from 'class-validator';

export class CreateCompanyProfileDto {
  @IsNotEmpty({ message: 'Company name is required' })
  @IsString()
  @MinLength(2, { message: 'Company name must be at least 2 characters' })
  @MaxLength(255, { message: 'Company name must not exceed 255 characters' })
  companyName: string;


  @IsOptional()
  @Matches(/^\+[1-9]\d{1,14}$/, {
    message: 'Phone must be in E.164 format (e.g., +12025551234)',
  })
  phone?: string;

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
  address?: string;

  @IsOptional()
  @IsUrl({}, { message: 'Invalid website URL format' })
  @MaxLength(255, { message: 'Website must not exceed 255 characters' })
  website?: string;
}
