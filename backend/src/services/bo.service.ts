import mongoose from "mongoose";

import {
  Bulletin,
  type BoStatus
} from "../models/bo.model.js";

import { BoSequence } from "../models/boSequence.model.js";
import { Occurrence } from "../models/occurrence.model.js";

import type {
  CreateBoData,
  UpdateBoData,
  BoFilters
} from "../types/bo.types.js";

import type {
  UserRole
} from "../models/user.model.js";

interface BoActor {
  userId: string;
  role: UserRole;
}

const allowedTransitions: Record<
  BoStatus,
  BoStatus[]
> = {
  RASCUNHO: [
    "REGISTRADO",
    "CANCELADO"
  ],

  REGISTRADO: [
    "EM_ANALISE",
    "CANCELADO"
  ],

  EM_ANALISE: [
    "CONCLUIDO",
    "CANCELADO"
  ],

  CONCLUIDO: [],

  CANCELADO: []
};

function isDuplicateKeyError(
  error: unknown
): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === 11000
  );
}

async function generateProtocolNumber() {
  const year = new Date().getFullYear();
  const key = `bo-${year}`;

  let counter;

  try {
    counter = await BoSequence.findOneAndUpdate(
      { key },
      { $inc: { value: 1 } },
      {
        new: true,
        upsert: true,
        setDefaultsOnInsert: true
      }
    );
  } catch (error) {
    // Trata a corrida de criação do primeiro contador do ano.
    if (!isDuplicateKeyError(error)) {
      throw error;
    }

    counter = await BoSequence.findOneAndUpdate(
      { key },
      { $inc: { value: 1 } },
      { new: true }
    );
  }

  if (!counter) {
    throw new Error(
      "Não foi possível gerar o número do boletim."
    );
  }

  return `SIM-BO-${year}-${String(
    counter.value
  ).padStart(6, "0")}`;
}

function escapeRegex(value: string) {
  return value.replace(
    /[.*+?^${}()|[\]\\]/g,
    "\\$&"
  );
}

function populateBo(query: any) {
  return query
    .populate(
      "occurrence",
      "title type status dateTime location"
    )
    .populate(
      "createdBy",
      "name email role"
    )
    .populate(
      "reviewedBy",
      "name email role"
    )
    .populate(
      "statusHistory.changedBy",
      "name email role"
    );
}

export async function getBulletins(
  filters: BoFilters = {}
) {
  const query: Record<string, unknown> = {};

  if (filters.search?.trim()) {
    const regex = new RegExp(
      escapeRegex(filters.search.trim()),
      "i"
    );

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
    const dateFilter: {
      $gte?: Date;
      $lte?: Date;
    } = {};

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

    if (
      dateFilter.$gte &&
      dateFilter.$lte &&
      dateFilter.$gte > dateFilter.$lte
    ) {
      throw new Error(
        "A data inicial não pode ser posterior à data final."
      );
    }

    query.eventDateTime = dateFilter;
  }

  return populateBo(
    Bulletin.find(query).sort({
      createdAt: -1
    })
  );
}

export async function getBulletinById(
  id: string
) {
  if (!mongoose.isValidObjectId(id)) {
    return null;
  }

  return populateBo(
    Bulletin.findById(id)
  );
}

export async function createBulletin(
  data: CreateBoData,
  userId: string
) {
  if (!mongoose.isValidObjectId(data.occurrence)) {
    throw new Error("Ocorrência inválida.");
  }

  const occurrence = await Occurrence.findById(
    data.occurrence
  );

  if (!occurrence) {
    throw new Error(
      "A ocorrência informada não existe."
    );
  }

  const protocolNumber =
    await generateProtocolNumber();

  const bulletin = await Bulletin.create({
    ...data,
    protocolNumber,
    status: "RASCUNHO",
    createdBy: userId,

    statusHistory: [
      {
        status: "RASCUNHO",
        changedBy: userId,
        changedAt: new Date(),
        note: "Boletim criado como rascunho."
      }
    ]
  });

  return getBulletinById(
    bulletin._id.toString()
  );
}

export async function updateBulletin(
  id: string,
  data: UpdateBoData
) {
  const bulletin = await Bulletin.findById(id);

  if (!bulletin) {
    return null;
  }

  if (bulletin.status !== "RASCUNHO") {
    throw new Error(
      "Somente boletins em rascunho podem ser editados."
    );
  }

  if (data.occurrence) {
    if (!mongoose.isValidObjectId(data.occurrence)) {
      throw new Error("Ocorrência inválida.");
    }

    const occurrence = await Occurrence.findById(
      data.occurrence
    );

    if (!occurrence) {
      throw new Error(
        "A ocorrência informada não existe."
      );
    }
  }

  Object.assign(
    bulletin,
    data
  );

  await bulletin.save();

  return getBulletinById(id);
}

export async function updateBulletinStatus(
  id: string,
  status: BoStatus,
  actor: BoActor,
  note?: string
) {
  const bulletin = await Bulletin.findById(id);

  if (!bulletin) {
    return null;
  }

  if (actor.role === "AGENTE") {
    const isOwner =
      bulletin.createdBy.toString() === actor.userId;

    if (
      !isOwner ||
      bulletin.status !== "RASCUNHO" ||
      status !== "REGISTRADO"
    ) {
      throw new Error(
        "Agente pode registrar apenas seus próprios rascunhos."
      );
    }
  } else if (
    actor.role !== "ADMIN" &&
    actor.role !== "GESTOR"
  ) {
    throw new Error(
      "Perfil sem permissão para tramitar boletins."
    );
  }

  const allowed =
    allowedTransitions[bulletin.status];

  if (!allowed.includes(status)) {
    throw new Error(
      `Transição inválida: ${bulletin.status} → ${status}.`
    );
  }

  const changedAt = new Date();

  bulletin.status = status;

  if (
    status === "REGISTRADO" &&
    !bulletin.registeredAt
  ) {
    bulletin.registeredAt = changedAt;
  }

  if (
    status === "EM_ANALISE" ||
    status === "CONCLUIDO"
  ) {
    bulletin.reviewedBy = new mongoose.Types.ObjectId(
      actor.userId
    );

    bulletin.reviewedAt = changedAt;
  }

  if (note?.trim()) {
    bulletin.reviewNotes = note.trim();
  }

  bulletin.statusHistory.push({
    status,
    changedBy: new mongoose.Types.ObjectId(
      actor.userId
    ),
    changedAt,
    note: note?.trim()
  });

  await bulletin.save();

  return getBulletinById(id);
}

export async function deleteBulletin(
  id: string
) {
  const bulletin = await Bulletin.findById(id);

  if (!bulletin) {
    return null;
  }

  if (bulletin.status !== "RASCUNHO") {
    throw new Error(
      "Somente boletins em rascunho podem ser excluídos."
    );
  }

  return Bulletin.findByIdAndDelete(id);
}