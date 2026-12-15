import api from "./api";

import type {
  Occurrence,
  OccurrenceStatus,
  OccurrencePriority,
  OccurrenceType,
  CreateOccurrenceData,
  UpdateOccurrenceData
} from "../types/occurrence";

interface OccurrencesResponse {
  success: boolean;
  data: Occurrence[];
}

interface OccurrenceResponse {
  success: boolean;
  data: Occurrence;
}

export interface OccurrenceFilters {
  search?: string;
  status?: OccurrenceStatus | "";
  priority?: OccurrencePriority | "";
  type?: OccurrenceType | "";
  startDate?: string;
  endDate?: string;
}

export async function getOccurrences(
  filters?: OccurrenceFilters
): Promise<Occurrence[]> {
  const response =
    await api.get<OccurrencesResponse>(
      "/occurrences",
      {
        params: filters
      }
    );

  return response.data.data;
}

export async function getOccurrence(
  id: string
): Promise<Occurrence> {
  const response =
    await api.get<OccurrenceResponse>(
      `/occurrences/${id}`
    );

  return response.data.data;
}

export async function createOccurrence(
  data: CreateOccurrenceData
): Promise<Occurrence> {
  const response =
    await api.post<OccurrenceResponse>(
      "/occurrences",
      data
    );

  return response.data.data;
}

export async function updateOccurrence(
  id: string,
  data: UpdateOccurrenceData
): Promise<Occurrence> {
  const response =
    await api.put<OccurrenceResponse>(
      `/occurrences/${id}`,
      data
    );

  return response.data.data;
}

export async function updateOccurrenceStatus(
  id: string,
  status: OccurrenceStatus
): Promise<void> {
  await api.patch(
    `/occurrences/${id}/status`,
    { status }
  );
}

export async function deleteOccurrence(
  id: string
): Promise<void> {
  await api.delete(
    `/occurrences/${id}`
  );
}