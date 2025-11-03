export interface IAuthenticateResponseDTO {
  type: string;
  token: string;
  expires_at: Date;
  refresh_token: string;
}
