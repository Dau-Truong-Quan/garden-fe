export interface User {
  id: string;
  username: string;
  email: string;
  name: string;
  role?: string;
  joinedAt: Date;
  avatarSeed?: string;
  avatarUrl?: string;
  avatarFileId?: string;
  phone?: string;
  dateOfBirth?: string;
  gender?: string;
  address?: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
  remember?: boolean;
}

export interface RegisterCredentials {
  name: string;
  username: string;
  email: string;
  password: string;
  acceptedTerms: boolean;
}

export interface AuthResponse {
  user: User;
  token: string;
  refreshToken?: string;
}
