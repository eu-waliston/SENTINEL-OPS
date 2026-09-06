export type UserRole =
  | "ADMIN"
  | "GESTOR"
  | "AGENTE"
  | "AUDITOR";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface LoginResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}