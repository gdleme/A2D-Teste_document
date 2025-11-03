export interface ITokenPayloadDTO {
  sub: string;
  email: string;
  type: string;
  role: string;
  isAuthenticated: boolean;
  iat: number;
  exp: number;
}
