import api from "./api";
import type { LoginResponse } from "../types/auth";

export interface LoginData {
  email: string;
  password: string;
}

export async function login(
  data: LoginData
): Promise<LoginResponse> {
  const response = await api.post<{
    success: boolean;
    message: string;
    data: LoginResponse;
  }>("/auth/login", data);

  return response.data.data;
}

export async function refreshToken(
  refreshToken: string
): Promise<string> {
  const response = await api.post<{
    success: boolean;
    message: string;
    data: {
      accessToken: string;
    };
  }>("/auth/refresh", {
    refreshToken
  });

  return response.data.data.accessToken;
}