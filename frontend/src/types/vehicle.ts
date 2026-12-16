import type { ReactNode } from "react";

export type VehicleStatus =
  "REGULAR" | "PENDENTE" | "RESTRITO" | "LOCALIZADO" | "INATIVO";

export type VehicleCategory =
  "PARTICULAR" | "OFICIAL" | "COMERCIAL" | "SERVICO";

export type VehicleType =
  "CARRO" | "MOTO" | "CAMINHAO" | "ONIBUS" | "UTILITARIO" | "OUTRO";

export interface Vehicle {
  [x: string]: ReactNode;
  _id: number;
  plate: string;

  renavam: string;
  brand: string;

  vehicleModel: string;
  year: number;

  color: string;
  category: VehicleCategory;

  type: VehicleType;
  status: VehicleStatus;

  ownerName: string;
  ownerDocumentNumber?: string;

  notes?: string;

  createdAt: string;
  updatedAt: string;
}

export interface CreateVehicleData {
  plate: string;
  renavam: string;

  brand: string;
  vehicleModel: string;

  year: number;
  color: string;

  category: VehicleCategory;
  type: VehicleType;

  status?: VehicleStatus;

  ownerName: string;
  ownerDocumentNumber?: string;

  notes?: string;
}

export type UpdateVehicleData = Partial<CreateVehicleData>