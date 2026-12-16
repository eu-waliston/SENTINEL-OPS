import type { Request, Response } from "express";

import type { BoStatus } from "../models/bo.model.js";

import type { CreateBoData, UpdateBoData } from "../types/bo.types.js";

import {
  createBulletin,
  deleteBulletin,
  getBulletinById,
  getBulletins,
  updateBulletin,
  updateBulletinStatus,
} from "../services/bo.service.js";

const validStatuses: BoStatus[] = [
  "RASCUNHO",
  "REGISTRADO",
  "EM_ANALISE",
  "CONCLUIDO",
  "CANCELADO",
];

const validNatures = [
  "ABORDAGEM",
  "ACIDENTE",
  "FURTO",
  "ROUBO",
  "DANO",
  "PERTURBACAO",
  "DESAPARECIMENTO",
  "OUTRA",
] as const;

function queryValue(value: unknown) {
  return typeof value === "string" ? value : undefined;
}

function pickBody<T extends object>(
  body: Record<string, unknown>,
  fields: (keyof T)[],
): T {
  const result: Partial<T> = {};

  for (const field of fields) {
    if (body[field as string] !== undefined) {
      result[field] = body[field as string] as T[keyof T];
    }
  }

  return result as T;
}

const editableFields: (keyof UpdateBoData)[] = [
  "occurrence",
  "title",
  "nature",
  "description",
  "eventDateTime",
  "eventLocation",
  "reporterName",
  "reviewNotes",
];

export async function listBulletins(req: Request, res: Response) {
  try {
    const status = queryValue(req.query.status);
    const nature = queryValue(req.query.nature);

    if (status && !validStatuses.includes(status as BoStatus)) {
      return res.status(400).json({
        success: false,
        message: "Status inválido.",
      });
    }

    if (
      nature &&
      !validNatures.includes(nature as (typeof validNatures)[number])
    ) {
      return res.status(400).json({
        success: false,
        message: "Natureza inválida.",
      });
    }

    const data = await getBulletins({
      search: queryValue(req.query.search),
      status: status as BoStatus | undefined,
      nature: nature as CreateBoData["nature"] | undefined,
      startDate: queryValue(req.query.startDate),
      endDate: queryValue(req.query.endDate),
    });

    return res.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error(error);

    return res.status(400).json({
      success: false,
      message:
        error instanceof Error ? error.message : "Erro ao listar boletins.",
    });
  }
}

export async function getBulletin(req: Request, res: Response) {
  try {
    const { id } = req.params as { id: string };

    const data = await getBulletinById(id);

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Boletim não encontrado.",
      });
    }

    return res.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Erro ao consultar boletim.",
    });
  }
}

export async function create(req: Request, res: Response) {
  try {
    const userId = req.user?.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Usuário não autenticado.",
      });
    }

    const data = pickBody<CreateBoData>(req.body, [
      "occurrence",
      "title",
      "nature",
      "description",
      "eventDateTime",
      "eventLocation",
      "reporterName",
    ]);

    const bulletin = await createBulletin(data, userId);

    return res.status(201).json({
      success: true,
      data: bulletin,
    });
  } catch (error) {
    console.error(error);

    return res.status(400).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Não foi possível criar o boletim.",
    });
  }
}

export async function update(req: Request, res: Response) {
  try {
    const { id } = req.params as { id: string };

    const data = pickBody<UpdateBoData>(req.body, editableFields);

    const bulletin = await updateBulletin(id, data);

    if (!bulletin) {
      return res.status(404).json({
        success: false,
        message: "Boletim não encontrado.",
      });
    }

    return res.json({
      success: true,
      data: bulletin,
    });
  } catch (error) {
    console.error(error);

    return res.status(400).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Não foi possível atualizar o boletim.",
    });
  }
}

export async function updateStatus(req: Request, res: Response) {
  try {
    const { id } = req.params as { id: string };

    const status = req.body.status as BoStatus;

    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Status inválido.",
      });
    }

    const userId = req.user?.userId;
    const role = req.user?.role;

    if (!userId || !role) {
      return res.status(401).json({
        success: false,
        message: "Usuário não autenticado.",
      });
    }

    const note = typeof req.body.note === "string" ? req.body.note : undefined;

    const bulletin = await updateBulletinStatus(
      id,
      status,
      { userId, role },
      note,
    );

    if (!bulletin) {
      return res.status(404).json({
        success: false,
        message: "Boletim não encontrado.",
      });
    }

    return res.json({
      success: true,
      data: bulletin,
    });
  } catch (error) {
    console.error(error);

    return res.status(400).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Não foi possível alterar o status.",
    });
  }
}

export async function remove(req: Request, res: Response) {
  try {
    const { id } = req.params as { id: string };

    const bulletin = await deleteBulletin(id);

    if (!bulletin) {
      return res.status(404).json({
        success: false,
        message: "Boletim não encontrado.",
      });
    }

    return res.json({
      success: true,
      message: "Boletim excluído.",
    });
  } catch (error) {
    console.error(error);

    return res.status(400).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Não foi possível excluir o boletim.",
    });
  }
}
