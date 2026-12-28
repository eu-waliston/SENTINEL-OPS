import type { PersonStatus } from "../models/person.model.js";

import type {
  PersonTargetType,
  PersonRelationship,
} from "../models/personLink.model.js";

export interface CreatePersonData {
  fullName: string;
  alias?: string;
  notes?: string;
}

export interface UpdatePersonData {
  fullName?: string;
  alias?: string;
  notes?: string;
}

export interface PersonFilters {
  search?: string;
  status?: PersonStatus;
}

export interface CreatePersonLinkData {
  targetType: PersonTargetType;
  target: string;
  relationship: PersonRelationship;
  description?: string;
}
