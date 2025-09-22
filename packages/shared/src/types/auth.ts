export interface JwtPayload {
  sub: string;
  email: string;
  role: string;
  regions: string[];
  iat: number;
  exp: number;
}

export interface LoginResponse {
  accessToken: string;
  user: {
    id: string;
    email: string;
    name: string;
    role: string;
    regions: Array<{
      id: string;
      name: string;
    }>;
    forcePasswordChange: boolean;
  };
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}
