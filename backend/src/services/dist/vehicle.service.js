"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
exports.__esModule = true;
exports.deleteVehicle = exports.updateVehicleStatus = exports.updateVehicle = exports.createVehicle = exports.getVehicleByPlate = exports.getVehicleById = exports.getVehicles = void 0;
var vehicle_model_js_1 = require("../models/vehicle.model.js");
function getVehicles(filters) {
    return __awaiter(this, void 0, void 0, function () {
        var query;
        return __generator(this, function (_a) {
            query = {};
            if (filters === null || filters === void 0 ? void 0 : filters.search) {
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
            if (filters === null || filters === void 0 ? void 0 : filters.status) {
                query.status = filters.status;
            }
            if (filters === null || filters === void 0 ? void 0 : filters.category) {
                query.category = filters.category;
            }
            if (filters === null || filters === void 0 ? void 0 : filters.type) {
                query.type = filters.type;
            }
            return [2 /*return*/, vehicle_model_js_1.Vehicle.find(query)
                    .sort({ createdAt: -1 })];
        });
    });
}
exports.getVehicles = getVehicles;
function getVehicleById(vehicleId) {
    return __awaiter(this, void 0, void 0, function () {
        var vehicle;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, vehicle_model_js_1.Vehicle.findById(vehicleId)];
                case 1:
                    vehicle = _a.sent();
                    if (!vehicle) {
                        throw new Error("Veículo não encontrado.");
                    }
                    return [2 /*return*/, vehicle];
            }
        });
    });
}
exports.getVehicleById = getVehicleById;
function getVehicleByPlate(plate) {
    return __awaiter(this, void 0, void 0, function () {
        var vehicle;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, vehicle_model_js_1.Vehicle.findOne({
                        plate: plate
                            .toUpperCase()
                            .trim()
                    })];
                case 1:
                    vehicle = _a.sent();
                    if (!vehicle) {
                        throw new Error("Nenhum veículo encontrado para esta placa.");
                    }
                    return [2 /*return*/, vehicle];
            }
        });
    });
}
exports.getVehicleByPlate = getVehicleByPlate;
function createVehicle(data) {
    return __awaiter(this, void 0, void 0, function () {
        var plate, renavam, existingPlate, existingRenavam, vehicle;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    plate = data.plate
                        .toUpperCase()
                        .trim();
                    renavam = data.renavam.trim();
                    return [4 /*yield*/, vehicle_model_js_1.Vehicle.findOne({ plate: plate })];
                case 1:
                    existingPlate = _a.sent();
                    if (existingPlate) {
                        throw new Error("Já existe um veículo cadastrado com esta placa.");
                    }
                    return [4 /*yield*/, vehicle_model_js_1.Vehicle.findOne({ renavam: renavam })];
                case 2:
                    existingRenavam = _a.sent();
                    if (existingRenavam) {
                        throw new Error("Já existe um veículo cadastrado com este RENAVAM.");
                    }
                    return [4 /*yield*/, vehicle_model_js_1.Vehicle.create(__assign(__assign({}, data), { plate: plate,
                            renavam: renavam }))];
                case 3:
                    vehicle = _a.sent();
                    return [2 /*return*/, vehicle];
            }
        });
    });
}
exports.createVehicle = createVehicle;
function updateVehicle(vehicleId, data) {
    return __awaiter(this, void 0, void 0, function () {
        var vehicle, plate, plateExists, renavam, renavamExists;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, vehicle_model_js_1.Vehicle.findById(vehicleId)];
                case 1:
                    vehicle = _a.sent();
                    if (!vehicle) {
                        throw new Error("Veículo não encontrado.");
                    }
                    if (!data.plate) return [3 /*break*/, 3];
                    plate = data.plate.toUpperCase().trim();
                    return [4 /*yield*/, vehicle_model_js_1.Vehicle.findOne({
                            plate: plate,
                            _id: { $ne: vehicleId }
                        })];
                case 2:
                    plateExists = _a.sent();
                    if (plateExists) {
                        throw new Error("Esta placa já está cadastrada.");
                    }
                    vehicle.plate = plate;
                    _a.label = 3;
                case 3:
                    if (!data.renavam) return [3 /*break*/, 5];
                    renavam = data.renavam.trim();
                    return [4 /*yield*/, vehicle_model_js_1.Vehicle.findOne({
                            renavam: renavam,
                            _id: { $ne: vehicleId }
                        })];
                case 4:
                    renavamExists = _a.sent();
                    if (renavamExists) {
                        throw new Error("Este RENAVAM já está cadastrado.");
                    }
                    vehicle.renavam = renavam;
                    _a.label = 5;
                case 5:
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
                        vehicle.ownerDocument =
                            data.ownerDocument;
                    }
                    if (data.notes !== undefined) {
                        vehicle.notes = data.notes;
                    }
                    return [4 /*yield*/, vehicle.save()];
                case 6:
                    _a.sent();
                    return [2 /*return*/, vehicle];
            }
        });
    });
}
exports.updateVehicle = updateVehicle;
function updateVehicleStatus(vehicleId, status) {
    return __awaiter(this, void 0, void 0, function () {
        var vehicle;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, vehicle_model_js_1.Vehicle.findById(vehicleId)];
                case 1:
                    vehicle = _a.sent();
                    if (!vehicle) {
                        throw new Error("Veículo não encontrado.");
                    }
                    vehicle.status = status;
                    return [4 /*yield*/, vehicle.save()];
                case 2:
                    _a.sent();
                    return [2 /*return*/, vehicle];
            }
        });
    });
}
exports.updateVehicleStatus = updateVehicleStatus;
function deleteVehicle(vehicleId) {
    return __awaiter(this, void 0, void 0, function () {
        var vehicle;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, vehicle_model_js_1.Vehicle.findById(vehicleId)];
                case 1:
                    vehicle = _a.sent();
                    if (!vehicle) {
                        throw new Error("Veículo não encontrado.");
                    }
                    return [4 /*yield*/, vehicle_model_js_1.Vehicle.findByIdAndDelete(vehicleId)];
                case 2:
                    _a.sent();
                    return [2 /*return*/, {
                            id: vehicleId
                        }];
            }
        });
    });
}
exports.deleteVehicle = deleteVehicle;
