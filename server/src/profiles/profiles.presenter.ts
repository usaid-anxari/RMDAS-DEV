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

export function toPublicUserResponse(user: UserProfile, featuredRecommendation?: any) {
  // Explicitly return only public fields - never expose private data
  const publicData = {
    firstName: user.firstName || '',
    jobTitle: user.jobTitle || null,
    slug: user.slug,
    featuredRecommendation: null as any,
  };

  // Only include featured recommendation if it exists and is completed
  if (featuredRecommendation && featuredRecommendation.status === 'completed' && featuredRecommendation.isFeatured) {
    publicData.featuredRecommendation = {
      recommenderName: featuredRecommendation.recommenderName,
      recommenderPosition: featuredRecommendation.recommenderPosition || null,
      contentPreview: featuredRecommendation.content.substring(0, 200) + '...',
      submittedAt: featuredRecommendation.submittedAt,
    };
  }

  return publicData;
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

export function toPublicCompanyResponse(company: CompanyProfile, featuredRecommendations?: any[]) {
  // Explicitly return only public fields - never expose private data
  const publicData = {
    companyName: company.companyName,
    website: company.website || null,
    slug: company.slug,
    featuredRecommendations: [] as any[],
  };

  // Only include featured recommendations that are completed (max 3)
  if (featuredRecommendations && featuredRecommendations.length > 0) {
    publicData.featuredRecommendations = featuredRecommendations
      .filter(rec => rec.status === 'completed' && rec.isFeatured)
      .slice(0, 3)
      .map(rec => ({
        recommenderName: rec.recommenderName,
        recommenderPosition: rec.recommenderPosition || null,
        contentPreview: rec.content.substring(0, 200) + '...',
        submittedAt: rec.submittedAt,
      }));
  }

  return publicData;
}
