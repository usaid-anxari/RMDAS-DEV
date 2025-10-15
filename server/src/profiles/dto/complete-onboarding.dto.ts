import { IsEnum, IsNotEmpty, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { CreateUserProfileDto } from './create-user-profile.dto.js';
import { CreateCompanyProfileDto } from './create-company-profile.dto.js';

export enum AccountType {
  USER = 'user',
  COMPANY = 'company',
}

export class CompleteOnboardingDto {
  @IsNotEmpty({ message: 'Account type is required' })
  @IsEnum(AccountType, { message: 'Account type must be either "user" or "company"' })
  accountType: AccountType;

  @IsNotEmpty({ message: 'Profile data is required' })
  @ValidateNested()
  @Type((options) => {
    // Dynamically determine which DTO to use based on accountType
    if (options?.object) {
      const obj = options.object as CompleteOnboardingDto;
      return obj.accountType === AccountType.USER
        ? CreateUserProfileDto
        : CreateCompanyProfileDto;
    }
    return CreateUserProfileDto;
  })
  profileData: CreateUserProfileDto | CreateCompanyProfileDto;
}
