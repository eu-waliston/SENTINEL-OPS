import { VehicleCategory, VehicleStatus, VehicleType } from '../models/vehicle.model.js';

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
    ownerDocument?: string;
    notes?: string;
}

export interface UpdateVehicleData {
    plate?: string;
    renavam?: string;
    brand?: string;
    vehicleModel?: string;
    year?: number;
    color?: string;
    category?: VehicleCategory;
    type?: VehicleType;
    status?: VehicleStatus;
    ownerName: string;
    ownerDocument?: string;
    notes?: string;
}