import mongoose from "mongoose";
import { Bulletin } from "../models/bo.model.js";
import { BoSequence } from "../models/boSequence.model.js";
import { Occurrence } from "../models/occurrence.model.js";
async function generateProtocolNumber() {
    const year = new Date().getFullYear();
    const counter = await BoSequence.findOneAndUpdate({ key: `bo-${year}` }, { $inc: { value: 1 } }, {
        new: true,
        upsert: true,
        setDefaultsOnInsert: true
    });
    return `SIM-BO-${year}-${String(counter.value).padStart(6, "0")}`;
}
function escapeRegex(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function populateBo(query) {
    return query
        .populate("occurrence", "title type status dateTime location")
        .populate("createdBy", "name email role")
        .populate("reviewedBy", "name email role");
}
export async function getBulletins(filters = {}) {
    const query = {};
    if (filters.search?.trim()) {
        const regex = new RegExp(escapeRegex(filters.search.trim()), "i");
        query.$or = [
            { protocolNumber: regex },
            { title: regex },
            { description: regex },
            { eventLocation: regex },
            { reporterName: regex }
        ];
    }
    if (filters.status) {
        query.status = filters.status;
    }
    if (filters.nature) {
        query.nature = filters.nature;
    }
    if (filters.startDate || filters.endDate) {
        const dateFilter = {};
        if (filters.startDate) {
            const start = new Date(filters.startDate);
            if (Number.isNaN(start.getTime())) {
                throw new Error("Data inicial inválida.");
            }
            start.setHours(0, 0, 0, 0);
            dateFilter.$gte = start;
        }
        if (filters.endDate) {
            const end = new Date(filters.endDate);
            if (Number.isNaN(end.getTime())) {
                throw new Error("Data final inválida.");
            }
            end.setHours(23, 59, 59, 999);
            dateFilter.$lte = end;
        }
        query.eventDateTime = dateFilter;
    }
    return populateBo(Bulletin.find(query).sort({
        createdAt: -1
    }));
}
export async function getBulletinById(id) {
    if (!mongoose.isValidObjectId(id)) {
        return null;
    }
    return populateBo(Bulletin.findById(id));
}
export async function createBulletin(data, userId) {
    if (!mongoose.isValidObjectId(data.occurrence)) {
        throw new Error("Ocorrência inválida.");
    }
    const occurrence = await Occurrence.findById(data.occurrence);
    if (!occurrence) {
        throw new Error("A ocorrência informada não existe.");
    }
    const protocolNumber = await generateProtocolNumber();
    const bulletin = await Bulletin.create({
        ...data,
        protocolNumber,
        status: "RASCUNHO",
        createdBy: userId
    });
    return getBulletinById(bulletin._id.toString());
}
export async function updateBulletin(id, data) {
    if (data.occurrence &&
        !mongoose.isValidObjectId(data.occurrence)) {
        throw new Error("Ocorrência inválida.");
    }
    if (data.occurrence) {
        const occurrence = await Occurrence.findById(data.occurrence);
        if (!occurrence) {
            throw new Error("A ocorrência informada não existe.");
        }
    }
    const bulletin = await Bulletin.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true
    });
    if (!bulletin) {
        return null;
    }
    return getBulletinById(id);
}
export async function updateBulletinStatus(id, status, actor) {
    const bulletin = await Bulletin.findById(id);
    if (!bulletin) {
        return null;
    }
    // AGENTE só pode registrar o próprio rascunho.
    if (actor.role === "AGENTE") {
        const isOwner = bulletin.createdBy.toString() === actor.userId;
        if (!isOwner ||
            bulletin.status !== "RASCUNHO" ||
            status !== "REGISTRADO") {
            throw new Error("Agente pode registrar apenas seus próprios rascunhos.");
        }
    }
    bulletin.status = status;
    if (status === "REGISTRADO" && !bulletin.registeredAt) {
        bulletin.registeredAt = new Date();
    }
    if (status === "EM_ANALISE" ||
        status === "CONCLUIDO") {
        bulletin.reviewedBy = new mongoose.Types.ObjectId(actor.userId);
        bulletin.reviewedAt = new Date();
    }
    await bulletin.save();
    return getBulletinById(id);
}
export async function deleteBulletin(id) {
    return Bulletin.findByIdAndDelete(id);
}
