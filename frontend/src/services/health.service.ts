import api from "./api";

export interface HealthResponse {
  success: boolean;
  service: string;
  status: string;
  database: string;
  timestamp: string;
}

export async function getHealth(): Promise<HealthResponse> {
  const response = await api.get<HealthResponse>("/health");

  return response.data;
}