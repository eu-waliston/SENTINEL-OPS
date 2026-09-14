export type UserRole =
  | "ADMIN"
  | "GESTOR"
  | "AGENTE"
  | "AUDITOR";

export interface User {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}