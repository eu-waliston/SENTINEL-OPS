import mongoose from "mongoose";

import {
  Occurrence,
  OccurrenceStatus
} from "../models/occurrence.model.js";

import type {
  CreateOccurrenceData,
  UpdateOccurrenceData,
  OccurrenceFilters
} from "../types/occurrence.types.js";

import {
  Vehicle
} from "../models/vehicle.model.js";

export async function getOccurrences(
  filters: OccurrenceFilters = {}
) {
  const query: Record<
    string,
    unknown
  > = {};

  if (filters.search) {
    const regex = new RegExp(
      filters.search,
      "i"
    );

    query.$or = [
      { title: regex },
      { description: regex },
      { location: regex }
    ];
  }

  if (filters.type) {
    query.type = filters.type;
  }

  if (filters.status) {
    query.status = filters.status;
  }

  if (filters.priority) {
    query.priority = filters.priority;
  }

  if (filters.vehicle) {
    if (
      mongoose.isValidObjectId(
        filters.vehicle
      )
    ) {
      query.vehicle =
        filters.vehicle;
    }
  }

  if (
    filters.startDate ||
    filters.endDate
  ) {
    const dateQuery: Record<
      string,
      Date
    > = {};

    if (filters.startDate) {
      dateQuery.$gte =
        new Date(
          filters.startDate
        );
    }

    if (filters.endDate) {
      const endDate =
        new Date(
          filters.endDate
        );

      endDate.setHours(
        23,
        59,
        59,
        999
      );

      dateQuery.$lte = endDate;
    }

    query.dateTime = dateQuery;
  }

  return Occurrence.find(query)
    .populate(
      "vehicle",
      "plate brand model"
    )
    .populate(
      "createdBy",
      "name email role"
    )
    .sort({
      dateTime: -1
    });
}

export async function getOccurrenceById(
  occurrenceId: string
) {
  return Occurrence.findById(
    occurrenceId
  )
    .populate(
      "vehicle",
      "plate brand model"
    )
    .populate(
      "createdBy",
      "name email role"
    );
}

export async function createOccurrence(
  data: CreateOccurrenceData,
  userId: string
) {
  if (data.vehicle) {
    const vehicle =
      await Vehicle.findById(
        data.vehicle
      );

    if (!vehicle) {
      throw new Error(
        "Veículo informado não encontrado."
      );
    }
  }

  return Occurrence.create({
    ...data,
    createdBy: userId
  });
}

export async function updateOccurrence(
  occurrenceId: string,
  data: UpdateOccurrenceData
) {
  if (data.vehicle) {
    const vehicle =
      await Vehicle.findById(
        data.vehicle
      );

    if (!vehicle) {
      throw new Error(
        "Veículo informado não encontrado."
      );
    }
  }

  return Occurrence.findByIdAndUpdate(
    occurrenceId,
    data,
    {
      new: true,
      runValidators: true
    }
  )
    .populate(
      "vehicle",
      "plate brand model"
    )
    .populate(
      "createdBy",
      "name email role"
    );
}

export async function updateOccurrenceStatus(
  occurrenceId: string,
  status: OccurrenceStatus
) {
  return Occurrence.findByIdAndUpdate(
    occurrenceId,
    { status },
    {
      new: true,
      runValidators: true
    }
  );
}

export async function deleteOccurrence(
  occurrenceId: string
) {
  return Occurrence.findByIdAndDelete(
    occurrenceId
  );
}