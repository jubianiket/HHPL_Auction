export type UserRole = 'Team Manager' | 'Auctioneer' | 'Admin';

export interface UserMetadata {
  email_verified: boolean;
  username?: string;
  role?: UserRole;
}

export interface AppMetadata {
  provider: string;
  providers: string[];
}

export interface User {
  id: string;
  email: string;
  username?: string;
  role?: UserRole;
  banned_until: string | null;
  created_at: string;
  confirmed_at: string | null;
  confirmation_sent_at: string | null;
  is_anonymous: boolean;
  is_sso_user: boolean;
  invited_at: string | null;
  last_sign_in_at: string | null;
  phone: string | null;
  raw_app_meta_data: AppMetadata;
  raw_user_meta_data: UserMetadata;
  updated_at: string;
  providers: string[];
}