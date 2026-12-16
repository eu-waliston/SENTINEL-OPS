import type {
  OccurrenceType
} from "../models/occurrence.model.js";

import type {
  BoStatus
} from "../models/bo.model.js";

export interface CreateBoData {
  occurrence: string;
  title: string;
  nature: OccurrenceType;
  description: string;
  eventDateTime: Date;
  eventLocation: string;
  reporterName: string;
}

export interface UpdateBoData {
  occurrence?: string;
  title?: string;
  nature?: OccurrenceType;
  description?: string;
  eventDateTime?: Date;
  eventLocation?: string;
  reporterName?: string;
  reviewNotes?: string;
}

export interface BoFilters {
  search?: string;
  status?: BoStatus;
  nature?: OccurrenceType;
  startDate?: string;
  endDate?: string;
}