export interface User {
  id: string;
  email: string;
  name: string;
  joinedAt: Date;
  avatarSeed?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
  remember?: boolean;
}

export interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
  acceptedTerms: boolean;
}

export interface AuthResponse {
  user: User;
  token: string;
}
