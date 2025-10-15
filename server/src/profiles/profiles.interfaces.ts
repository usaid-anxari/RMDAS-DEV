export type ProfileType = 'user' | 'company';

export interface CheckProfileExistsResult {
  exists: boolean;
  type?: ProfileType;
  id?: string;
}

export interface FoundProfile<T = any> {
  type: ProfileType;
  profile: T;
}
