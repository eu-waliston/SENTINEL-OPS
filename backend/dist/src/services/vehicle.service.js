import { Vehicle } from "../models/vehicle.model.js";
export async function getVehicles(filters) {
    const query = {};
    if (filters?.search) {
        query.$or = [
            {
                plate: {
                    $regex: filters.search,
                    $options: "i"
                }
            },
            {
                renavam: {
                    $regex: filters.search,
                    $options: "i"
                }
            },
            {
                brand: {
                    $regex: filters.search,
                    $options: "i"
                }
            },
            {
                model: {
                    $regex: filters.search,
                    $options: "i"
                }
            },
            {
                ownerName: {
                    $regex: filters.search,
                    $options: "i"
                }
            }
        ];
    }
    if (filters?.status) {
        query.status = filters.status;
    }
    if (filters?.category) {
        query.category = filters.category;
    }
    if (filters?.type) {
        query.type = filters.type;
    }
    return Vehicle.find(query)
        .sort({ createdAt: -1 });
}
export async function getVehicleById(vehicleId) {
    const vehicle = await Vehicle.findById(vehicleId);
    if (!vehicle) {
        throw new Error("Veículo não encontrado.");
    }
    return vehicle;
}
export async function getVehicleByPlate(plate) {
    const vehicle = await Vehicle.findOne({
        plate: plate
            .toUpperCase()
            .trim()
    });
    if (!vehicle) {
        throw new Error("Nenhum veículo encontrado para esta placa.");
    }
    return vehicle;
}
export async function createVehicle(data) {
    const plate = data.plate
        .toUpperCase()
        .trim();
    const renavam = data.renavam.trim();
    const existingPlate = await Vehicle.findOne({ plate });
    if (existingPlate) {
        throw new Error("Já existe um veículo cadastrado com esta placa.");
    }
    const existingRenavam = await Vehicle.findOne({ renavam });
    if (existingRenavam) {
        throw new Error("Já existe um veículo cadastrado com este RENAVAM.");
    }
    const vehicle = await Vehicle.create({
        ...data,
        plate,
        renavam
    });
    return vehicle;
}
export async function updateVehicle(vehicleId, data) {
    const vehicle = await Vehicle.findById(vehicleId);
    if (!vehicle) {
        throw new Error("Veículo não encontrado.");
    }
    if (data.plate) {
        const plate = data.plate.toUpperCase().trim();
        const plateExists = await Vehicle.findOne({
            plate,
            _id: { $ne: vehicleId }
        });
        if (plateExists) {
            throw new Error("Esta placa já está cadastrada.");
        }
        vehicle.plate = plate;
    }
    if (data.renavam) {
        const renavam = data.renavam.trim();
        const renavamExists = await Vehicle.findOne({
            renavam,
            _id: { $ne: vehicleId }
        });
        if (renavamExists) {
            throw new Error("Este RENAVAM já está cadastrado.");
        }
        vehicle.renavam = renavam;
    }
    if (data.brand !== undefined) {
        vehicle.brand = data.brand;
    }
    if (data.vehicleModel !== undefined) {
        vehicle.vehicleModel = data.vehicleModel;
    }
    if (data.year !== undefined) {
        vehicle.year = data.year;
    }
    if (data.color !== undefined) {
        vehicle.color = data.color;
    }
    if (data.category !== undefined) {
        vehicle.category = data.category;
    }
    if (data.type !== undefined) {
        vehicle.type = data.type;
    }
    if (data.status !== undefined) {
        vehicle.status = data.status;
    }
    if (data.ownerName !== undefined) {
        vehicle.ownerName = data.ownerName;
    }
    if (data.ownerDocument !== undefined) {
        vehicle.ownerDocumentNumber =
            data.ownerDocument;
    }
    if (data.notes !== undefined) {
        vehicle.notes = data.notes;
    }
    await vehicle.save();
    return vehicle;
}
export async function updateVehicleStatus(vehicleId, status) {
    const vehicle = await Vehicle.findByIdAndUpdate(vehicleId, { status }, { new: true, runValidator: true });
    if (!vehicle) {
        throw new Error("Veículo não encontrado.");
    }
    return vehicle;
}
export async function deleteVehicle(vehicleId) {
    const vehicle = await Vehicle.findById(vehicleId);
    if (!vehicle) {
        throw new Error("Veículo não encontrado.");
    }
    await Vehicle.findByIdAndDelete(vehicleId);
    return {
        id: vehicleId
    };
}
