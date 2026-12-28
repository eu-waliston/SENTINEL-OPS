import mongoose from "mongoose";

import { Person, type PersonStatus } from "../models/person.model.js";

import { PersonSequence } from "../models/personSequence.model.js";

import { PersonLink } from "../models/personLink.model.js";

import { Occurrence } from "../models/occurrence.model.js";
import { Bulletin } from "../models/bo.model.js";

import type {
  CreatePersonData,
  UpdatePersonData,
  PersonFilters,
} from "../types/person.types.js";

function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function isDuplicateKeyError(error: unknown) {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === 11000
  );
}

async function generateReferenceCode() {
  const year = new Date().getFullYear();
  const key = `person-${year}`;

  let counter;

  try {
    counter = await PersonSequence.findOneAndUpdate(
      { key },
      { $inc: { value: 1 } },
      {
        new: true,
        upsert: true,
        setDefaultsOnInsert: true,
      },
    );
  } catch (error) {
    if (!isDuplicateKeyError(error)) {
      throw error;
    }

    counter = await PersonSequence.findOneAndUpdate(
      { key },
      { $inc: { value: 1 } },
      { new: true },
    );
  }

  if (!counter) {
    throw new Error("Não foi possível gerar o identificador.");
  }

  return `SIM-PES-${year}-${String(counter.value).padStart(6, "0")}`;
}

export async function getPeople(filters: PersonFilters = {}) {
  const query: Record<string, unknown> = {};

  if (filters.status) {
    query.status = filters.status;
  }

  if (filters.search?.trim()) {
    const regex = new RegExp(escapeRegex(filters.search.trim()), "i");

    query.$or = [
      { referenceCode: regex },
      { fullName: regex },
      { alias: regex },
    ];
  }

  return Person.find(query)
    .populate("createdBy", "name email role")
    .sort({ createdAt: -1 });
}

export async function getPersonById(id: string) {
  if (!mongoose.isValidObjectId(id)) {
    return null;
  }

  return Person.findById(id).populate("createdBy", "name email role");
}

export async function createPerson(data: CreatePersonData, userId: string) {
  const referenceCode = await generateReferenceCode();

  const person = await Person.create({
    referenceCode,
    fullName: data.fullName,
    alias: data.alias,
    notes: data.notes,
    status: "ATIVO",
    createdBy: userId,
  });

  return getPersonById(person._id.toString());
}

export async function updatePerson(id: string, data: UpdatePersonData) {
  const person = await Person.findById(id);

  if (!person) {
    return null;
  }

  if (person.status === "ARQUIVADO") {
    throw new Error("Um cadastro arquivado não pode ser editado.");
  }

  if (data.fullName !== undefined) {
    person.fullName = data.fullName;
  }

  if (data.alias !== undefined) {
    person.alias = data.alias;
  }

  if (data.notes !== undefined) {
    person.notes = data.notes;
  }

  await person.save();

  return getPersonById(id);
}

export async function updatePersonStatus(id: string, status: PersonStatus) {
  const person = await Person.findById(id);

  if (!person) {
    return null;
  }

  person.status = status;

  await person.save();

  return getPersonById(id);
}

export async function getPersonLinks(personId: string) {
  if (!mongoose.isValidObjectId(personId)) {
    throw new Error("Identificador de pessoa inválido.");
  }

  return PersonLink.find({
    person: personId,
  })
    .populate("target")
    .populate("createdBy", "name email role")
    .sort({ createdAt: -1 });
}

export async function createPersonLink(
  personId: string,
  data: import("../types/person.types.js").CreatePersonLinkData,
  userId: string,
) {
  if (
    !mongoose.isValidObjectId(personId) ||
    !mongoose.isValidObjectId(data.target)
  ) {
    throw new Error("Identificador inválido.");
  }

  const person = await Person.findById(personId);

  if (!person) {
    throw new Error("Pessoa não encontrada.");
  }

  if (person.status !== "ATIVO") {
    throw new Error(
      "Somente pessoas com cadastro ativo podem receber novos vínculos.",
    );
  }

  const targetModel =
    data.targetType === "OCCURRENCE" ? "Occurrence" : "Bulletin";

  const targetExists =
    data.targetType === "OCCURRENCE"
      ? await Occurrence.exists({
          _id: data.target,
        })
      : await Bulletin.exists({
          _id: data.target,
        });

  if (!targetExists) {
    throw new Error("Registro relacionado não encontrado.");
  }

  try {
    const link = await PersonLink.create({
      person: personId,
      targetType: data.targetType,
      targetModel,
      target: data.target,
      relationship: data.relationship,
      description: data.description,
      createdBy: userId,
    });

    return PersonLink.findById(link._id)
      .populate("target")
      .populate("createdBy", "name email role");
  } catch (error) {
    if (isDuplicateKeyError(error)) {
      throw new Error("Esse vínculo já existe.");
    }

    throw error;
  }
}

export async function deletePersonLink(personId: string, linkId: string) {
  if (
    !mongoose.isValidObjectId(personId) ||
    !mongoose.isValidObjectId(linkId)
  ) {
    throw new Error("Identificador inválido.");
  }

  return PersonLink.findOneAndDelete({
    _id: linkId,
    person: personId,
  });
}
