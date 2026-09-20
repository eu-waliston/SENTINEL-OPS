import api from "../services/api";

import type {
  Vehicle,
  VehicleCategory,
  VehicleStatus,
  VehicleType,
} from "../types/vehicle";

interface VehiclesResponse {
  success: boolean;
  data: Vehicle[];
}

interface VehicleResponse {
  success: boolean;
  data: Vehicle;
}

export interface VehicleFilters {
  category?: VehicleCategory | "";
  status?: VehicleStatus | "";
  type?: VehicleType | "";
  search?: string;
}

export async function getVehicles(
  filters?: VehicleFilters,
): Promise<Vehicle[]> {
  const response = await api.get<VehiclesResponse>("/vehicles", {
    params: filters,
  });
  return response.data.data;
}

export async function getVehicle(plate: string): Promise<Vehicle> {
  const response = await api.get<VehicleResponse>(`/vehicles/${plate}`);
  return response.data.data;
}

export async function createVehicle(
  data: Omit<Vehicle, "_id" | "createdAt" | "updatedAt">,
): Promise<Vehicle> {
  const response = await api.post<VehicleResponse>("/vehicles", data);
  return response.data.data;
}

export async function updateVehicle(
  id: string,
  data: Partial<Omit<Vehicle, "_id" | "createdAt" | "updatedAt">>,
): Promise<Vehicle> {
  const response = await api.put<VehicleResponse>(`/vehicles/${id}`, data);
  return response.data.data;
}

export async function updateVehicleStatus(
  id: string,
  status: VehicleStatus,
): Promise<void> {
  await api.patch(`/vehicles/${id}/status`, { status });
}

export async function deleteVehicle(id: string): Promise<void> {
  await api.delete(`/vehicles/${id}`);
}
