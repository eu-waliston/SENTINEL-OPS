import type {
  OccurrenceType
} from "./occurrence";

export type BoStatus =
  | "RASCUNHO"
  | "REGISTRADO"
  | "EM_ANALISE"
  | "CONCLUIDO"
  | "CANCELADO";

export interface BoOccurrence {
  _id: string;
  title: string;
  type: OccurrenceType;
  status: string;
  dateTime: string;
  location?: string;
}

export interface BoUser {
  _id: string;
  name: string;
  email: string;
  role: string;
}

export interface BoStatusHistoryEntry {
  status: BoStatus;
  changedBy: BoUser | null;
  changedAt: string;
  note?: string;
}

export interface Bulletin {
  _id: string;
  protocolNumber: string;

  occurrence: BoOccurrence;

  title: string;
  nature: OccurrenceType;
  description: string;

  eventDateTime: string;
  eventLocation: string;

  reporterName: string;

  status: BoStatus;
  statusHistory: BoStatusHistoryEntry[];

  createdBy: BoUser;

  registeredAt?: string;

  reviewedBy?: BoUser;
  reviewedAt?: string;
  reviewNotes?: string;

  createdAt: string;
  updatedAt: string;
}

export interface CreateBoData {
  occurrence: string;
  title: string;
  nature: OccurrenceType;
  description: string;
  eventDateTime: string;
  eventLocation: string;
  reporterName: string;
}

export type UpdateBoData =
  Partial<CreateBoData> & {
    reviewNotes?: string;
  };

export interface BoFilters {
  search?: string;
  status?: BoStatus | "";
  nature?: OccurrenceType | "";
  startDate?: string;
  endDate?: string;
}