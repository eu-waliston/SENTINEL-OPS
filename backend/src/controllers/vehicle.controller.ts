import { Request, Response } from 'express';
import { ParamsDictionary } from "express-serve-static-core";

interface VehicleParams extends ParamsDictionary {
    id: string;
}

import {
  // 2xx
  ok,
  created,
  noContent,

  // 4xx
  badRequest,
  unauthorized,
  forbidden,
  notFound,
  methodNotAllowed,
  conflict,
  unprocessableEntity,
  tooManyRequests,

  // 5xx
  serverError,
  notImplemented,
  badGateway,
  serviceUnavailable,
  gatewayTimeout
} from "../utils/http.response.js";

import {
  createVehicle,
  deleteVehicle,
  getVehicleById,
  getVehicleByPlate,
  getVehicles,
  updateVehicle,
  updateVehicleStatus
} from "../services/vehicle.service.js";
import { get } from 'mongoose';

export async function listVehicles(req: Request, res: Response): Promise<void> {
  const { search, status, category, type } = req.query;

  const vehicles = await getVehicles({
    search: typeof search === "string" ? search : undefined,
    status: typeof status === "string" ? status : undefined,
    category: typeof category === "string" ? category : undefined,
    type: typeof type === "string" ? type : undefined
  });

  ok(res, vehicles)
}

export async function getVehicle(req: Request<VehicleParams>, res: Response): Promise<void> {
  const vehicle = await getVehicleById(req.params.id);

  ok(res, vehicle)
}

export async function getByPlate(req: Request<VehicleParams>, res: Response): Promise<void> {
  const vehicle = await getVehicleByPlate(req.params.id);

  ok(res, vehicle)
}

export async function create(req: Request, res: Response): Promise<void> {
  const vehicle = await createVehicle(req.body)
  created(res, vehicle)
}

export async function update(req: Request<VehicleParams>, res: Response): Promise<void> {
  const vehicle = await updateVehicle(req.params.id, req.body);
  ok(res, vehicle);
}

export async function updateStatus(req: Request<VehicleParams>, res: Response): Promise<void> {
  const { status } = req.body;

  if (!status) {
    badRequest(res, "status is required");
    return;
  }
  
  const vehicle = await updateVehicleStatus(req.params.id, status);
  ok(res, vehicle);
}

export async function remove(req: Request<VehicleParams>, res: Response): Promise<void> {
  const vehicle = await deleteVehicle(req.params.id);
  ok(res, vehicle);
}


