import api from "./api";

import type {
  Person,
  PersonLink,
  PersonStatus,
  PersonFilters,
  CreatePersonData,
  UpdatePersonData,
  CreatePersonLinkData,
} from "../types/person";

interface PeopleResponse {
  success: boolean;
  data: Person[];
}

interface PersonResponse {
  success: boolean;
  data: Person;
}

interface PersonLinksResponse {
  success: boolean;
  data: PersonLink[];
}

interface PersonLinkResponse {
  success: boolean;
  data: PersonLink;
}

export async function getPeople(filters?: PersonFilters): Promise<Person[]> {
  const response = await api.get<PeopleResponse>("/people", {
    params: filters,
  });

  return response.data.data;
}

export async function getPerson(id: string): Promise<Person> {
  const response = await api.get<PersonResponse>(`/people/${id}`);

  return response.data.data;
}

export async function createPerson(data: CreatePersonData): Promise<Person> {
  const response = await api.post<PersonResponse>("/people", data);

  return response.data.data;
}

export async function updatePerson(
  id: string,
  data: UpdatePersonData,
): Promise<Person> {
  const response = await api.put<PersonResponse>(`/people/${id}`, data);

  return response.data.data;
}

export async function updatePersonStatus(
  id: string,
  status: PersonStatus,
): Promise<Person> {
  const response = await api.patch<PersonResponse>(`/people/${id}/status`, {
    status,
  });

  return response.data.data;
}

export async function getPersonLinks(id: string): Promise<PersonLink[]> {
  const response = await api.get<PersonLinksResponse>(`/people/${id}/links`);

  return response.data.data;
}

export async function createPersonLink(
  id: string,
  data: CreatePersonLinkData,
): Promise<PersonLink> {
  const response = await api.post<PersonLinkResponse>(
    `/people/${id}/links`,
    data,
  );

  return response.data.data;
}

export async function deletePersonLink(
  personId: string,
  linkId: string,
): Promise<void> {
  await api.delete(`/people/${personId}/links/${linkId}`);
}
