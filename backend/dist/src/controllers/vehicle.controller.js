import { 
// 2xx
ok, created, 
// 4xx
badRequest } from "../utils/http.response.js";
import { createVehicle, deleteVehicle, getVehicleById, getVehicleByPlate, getVehicles, updateVehicle, updateVehicleStatus } from "../services/vehicle.service.js";
export async function listVehicles(req, res) {
    const { search, status, category, type } = req.query;
    const vehicles = await getVehicles({
        search: typeof search === "string" ? search : undefined,
        status: typeof status === "string" ? status : undefined,
        category: typeof category === "string" ? category : undefined,
        type: typeof type === "string" ? type : undefined
    });
    ok(res, vehicles);
}
export async function getVehicle(req, res) {
    const vehicle = await getVehicleById(req.params.id);
    ok(res, vehicle);
}
export async function getByPlate(req, res) {
    const vehicle = await getVehicleByPlate(req.params.id);
    ok(res, vehicle);
}
export async function create(req, res) {
    const vehicle = await createVehicle(req.body);
    created(res, vehicle);
}
export async function update(req, res) {
    const vehicle = await updateVehicle(req.params.id, req.body);
    ok(res, vehicle);
}
export async function updateStatus(req, res) {
    const { status } = req.body;
    if (!status) {
        badRequest(res);
        return;
    }
    const vehicle = await updateVehicleStatus(req.params.id, status);
    ok(res, vehicle);
}
export async function remove(req, res) {
    const result = await deleteVehicle(req.params.id);
    ok(res, result);
}
