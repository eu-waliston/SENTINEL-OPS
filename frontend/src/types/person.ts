export type PersonStatus = "ATIVO" | "INATIVO" | "ARQUIVADO";

export type PersonTargetType = "OCCURRENCE" | "BULLETIN";

export type PersonRelationship =
  | "COMUNICANTE"
  | "VITIMA"
  | "TESTEMUNHA"
  | "ENVOLVIDO"
  | "RESPONSAVEL"
  | "OUTRO";

export interface PersonUser {
  _id: string;
  name: string;
  email: string;
  role: string;
}

export interface Person {
  _id: string;
  referenceCode: string;
  fullName: string;
  alias?: string;
  notes?: string;
  status: PersonStatus;
  createdBy: PersonUser;
  createdAt: string;
  updatedAt: string;
}

export interface PersonLinkTarget {
  _id: string;
  title?: string;
  protocolNumber?: string;
  type?: string;
  status?: string;
}

export interface PersonLink {
  _id: string;
  person: string;
  targetType: PersonTargetType;
  targetModel: "Occurrence" | "Bulletin";
  target: PersonLinkTarget | null;
  relationship: PersonRelationship;
  description?: string;
  createdBy: PersonUser;
  createdAt: string;
}

export interface CreatePersonData {
  fullName: string;
  alias?: string;
  notes?: string;
}

export type UpdatePersonData = Partial<CreatePersonData>;

export interface PersonFilters {
  search?: string;
  status?: PersonStatus | "";
}

export interface CreatePersonLinkData {
  targetType: PersonTargetType;
  target: string;
  relationship: PersonRelationship;
  description?: string;
}
