export type OccurrenceStatus =
  | "ABERTA"
  | "EM_ANDAMENTO"
  | "RESOLVIDA"
  | "ARQUIVADA"
  | "CANCELADA";

export type OccurrencePriority =
  | "BAIXA"
  | "MEDIA"
  | "ALTA"
  | "CRITICA";

export type OccurrenceType =
  | "ABORDAGEM"
  | "ACIDENTE"
  | "FURTO"
  | "ROUBO"
  | "DANO"
  | "PERTURBACAO"
  | "DESAPARECIMENTO"
  | "OUTRA";

export interface OccurrenceVehicle {
  _id: string;
  plate: string;
  brand: string;
  model: string;
}

export interface OccurrenceUser {
  _id: string;
  name: string;
  email: string;
  role: string;
}

export interface Occurrence {
  _id: string;

  title: string;

  type: OccurrenceType;

  status: OccurrenceStatus;

  priority: OccurrencePriority;

  description: string;

  dateTime: string;

  location?: string;

  vehicle?: OccurrenceVehicle;

  createdBy: OccurrenceUser;

  createdAt: string;
  updatedAt: string;
}

export interface CreateOccurrenceData {
  title: string;

  type: OccurrenceType;

  status?: OccurrenceStatus;

  priority: OccurrencePriority;

  description: string;

  dateTime: string;

  location?: string;

  vehicle?: string;
}

export type UpdateOccurrenceData =
  Partial<CreateOccurrenceData>;