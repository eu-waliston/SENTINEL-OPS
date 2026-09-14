
import { Request, Response } from "express";

import {
    createUser,
    deleteUser,
    getUserById,
    getUsers,
    getUsersByRole,
    updateUser,
    updateUserStatus
} from "../services/user.service.js";

import {
    // 2xx
    ok,
    created,
    noContent,

    // 4xx
    badRequest,
    unauthorized,
    forbidden,
    notFound,
    methodNotAllowed,
    conflict,
    unprocessableEntity,
    tooManyRequests,

    // 5xx
    serverError,
    notImplemented,
    badGateway,
    serviceUnavailable,
    gatewayTimeout
} from "../utils/http.response.js";

interface UserParams {
    id: string;
}

export async function listUsers(
  req: Request,
  res: Response
): Promise<void> {
  const {
    search,
    role,
    active
  } = req.query;

  const users = await getUsers({
    search:
      typeof search === "string"
        ? search
        : undefined,

    role:
      typeof role === "string"
        ? role as any
        : undefined,

    active:
      active === "true"
        ? true
        : active === "false"
          ? false
          : undefined
  });

  res.status(200).json({
    success: true,
    data: users
  });
}

export async function getUser(
    req: Request<UserParams>,
    res: Response
): Promise<void> {
    const user = await getUserById(
        req.params.id
    );

    ok(res, user)
}

export async function create(
    req: Request,
    res: Response
): Promise<void> {
    const user = await createUser(req.body);

    created(res, user)
}

export async function update(
    req: Request<UserParams>,
    res: Response
): Promise<void> {
    const user = await updateUser(
        req.params.id,
        req.body
    );

    ok(res, user)
}

export async function updateStatus(
    req: Request<UserParams>,
    res: Response
): Promise<void> {
    const { active } = req.body;

    if (typeof active !== "boolean") {
        badRequest(res)

        return;
    }

    const user = await updateUserStatus(
        req.params.id,
        active
    );

    ok(res, user)
}

export async function remove(
    req: Request<UserParams>,
    res: Response
): Promise<void> {
    const user = await deleteUser(
        req.params.id,
        req.user?.userId
    );

    ok(res,user)
}

export async function listByRole(
    req: Request,
    res: Response
): Promise<void> {
    const users = await getUsersByRole(
        req.params.role as any
    );

    ok(res,users)
}
