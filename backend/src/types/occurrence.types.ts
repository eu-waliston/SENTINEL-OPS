import type {
  OccurrencePriority,
  OccurrenceStatus,
  OccurrenceType
} from "../models/occurrence.model.js";

export interface CreateOccurrenceData {
  title: string;

  type: OccurrenceType;

  status?: OccurrenceStatus;

  priority: OccurrencePriority;

  description: string;

  dateTime: Date;

  location?: string;

  vehicle?: string;
}

export interface UpdateOccurrenceData {
  title?: string;

  type?: OccurrenceType;

  status?: OccurrenceStatus;

  priority?: OccurrencePriority;

  description?: string;

  dateTime?: Date;

  location?: string;

  vehicle?: string;
}

export interface OccurrenceFilters {
  search?: string;

  type?: OccurrenceType;

  status?: OccurrenceStatus;

  priority?: OccurrencePriority;

  vehicle?: string;

  startDate?: string;

  endDate?: string;
}