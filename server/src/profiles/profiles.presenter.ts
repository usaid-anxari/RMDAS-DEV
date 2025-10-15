// src/profiles/profiles.presenter.ts
import { UserProfile } from './entities/user-profile.entity.js';
import { CompanyProfile } from './entities/company-profile.entity.js';

export function toPrivateUserResponse(user: UserProfile) {
  return {
    id: user.auth0Id,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    jobTitle: user.jobTitle,
    companyName: user.companyName,
    phone: user.phone,
    slug: user.slug,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

export function toPublicUserResponse(user: UserProfile) {
  return {
    id: user.auth0Id,
    firstName: user.firstName,
    lastName: user.lastName,
    jobTitle: user.jobTitle,
    companyName: user.companyName,
    slug: user.slug,
  };
}

export function toPrivateCompanyResponse(company: CompanyProfile) {
  return {
    id: company.auth0Id,
    companyName: company.companyName,
    email: company.email ?? null,
    phone: company.phone ?? null,
    address: company.address ?? null,
    website: company.website ?? null,
    slug: company.slug,
    createdAt: company.createdAt,
    updatedAt: company.updatedAt,
  };
}

export function toPublicCompanyResponse(company: CompanyProfile) {
  return {
    id: company.auth0Id,
    companyName: company.companyName,
    website: company.website ?? null,
    address: company.address ?? null,
    slug: company.slug,
  };
}
