import api from "./api";

import type {
  Bulletin,
  BoFilters,
  BoStatus,
  CreateBoData,
  UpdateBoData,
} from "../types/bo";

interface BoListResponse {
  success: boolean;
  data: Bulletin[];
}

interface BoResponse {
  success: boolean;
  data: Bulletin;
}

export async function getBulletins(filters?: BoFilters): Promise<Bulletin[]> {
  const response = await api.get<BoListResponse>("/bos", {
    params: filters,
  });

  return response.data.data;
}

export async function getBulletin(id: string): Promise<Bulletin> {
  const response = await api.get<BoResponse>(`/bos/${id}`);

  return response.data.data;
}

export async function createBulletin(data: CreateBoData): Promise<Bulletin> {
  const response = await api.post<BoResponse>("/bos", data);

  return response.data.data;
}

export async function updateBulletin(
  id: string,
  data: UpdateBoData,
): Promise<Bulletin> {
  const response = await api.put<BoResponse>(`/bos/${id}`, data);

  return response.data.data;
}

export async function updateBulletinStatus(
  id: string,
  status: BoStatus,
  note?: string
): Promise<Bulletin> {
  const response = await api.patch<BoResponse>(
    `/bos/${id}/status`,
    {
      status,
      note
    }
  );

  return response.data.data;
}

export async function deleteBulletin(id: string): Promise<void> {
  await api.delete(`/bos/${id}`);
}
