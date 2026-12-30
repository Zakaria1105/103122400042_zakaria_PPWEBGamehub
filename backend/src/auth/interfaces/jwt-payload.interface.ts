export interface JwtPayload {
  sub: string;
  email: string;
  name: string;
  role: string;
}

export interface SafeUser {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  accessToken: string;
  tokenType: 'Bearer';
  expiresIn: string;
  user: SafeUser;
}

export interface RegisterResponse extends AuthResponse {
  message: string;
}
