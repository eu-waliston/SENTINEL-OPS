import api from "./api";
import type { User, UserRole } from "../types/user";

interface UsersResponse {
  success: boolean;
  data: User[];
}

interface UserResponse {
  success: boolean;
  data: User;
}

export interface UserFilters {
  search?: string;
  role?: UserRole | "";
  active?: boolean | "";
}

export async function getUsers(
  filters?: UserFilters
): Promise<User[]> {
  const response =
    await api.get<UsersResponse>(
      "/users",
      {
        params: filters
      }
    );

  return response.data.data;
}

export async function getUser(
  id: string
): Promise<User> {
  const response =
    await api.get<UserResponse>(
      `/users/${id}`
    );

  return response.data.data;
}

export async function createUser(data: {
  name: string;
  email: string;
  password: string;
  role: UserRole;
}): Promise<User> {
  const response =
    await api.post<UserResponse>(
      "/users",
      data
    );

  return response.data.data;
}

export async function updateUser(
  id: string,
  data: {
    name?: string;
    email?: string;
    role?: UserRole;
  }
): Promise<User> {
  const response =
    await api.put<UserResponse>(
      `/users/${id}`,
      data
    );

  return response.data.data;
}

export async function updateUserStatus(
  id: string,
  active: boolean
): Promise<void> {
  await api.patch(
    `/users/${id}/status`,
    { active }
  );
}

export async function deleteUser(
  id: string
): Promise<void> {
  await api.delete(`/users/${id}`);
}