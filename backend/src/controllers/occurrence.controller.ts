import type {
  Request,
  Response
} from "express";

import {
  createOccurrence,
  deleteOccurrence,
  getOccurrenceById,
  getOccurrences,
  updateOccurrence,
  updateOccurrenceStatus
} from "../services/occurrence.service.js";

export async function listOccurrences(
  req: Request,
  res: Response
) {
  try {
    const occurrences =
      await getOccurrences({
        search:
          typeof req.query.search ===
          "string"
            ? req.query.search
            : undefined,

        type:
          typeof req.query.type ===
          "string"
            ? req.query.type as any
            : undefined,

        status:
          typeof req.query.status ===
          "string"
            ? req.query.status as any
            : undefined,

        priority:
          typeof req.query.priority ===
          "string"
            ? req.query.priority as any
            : undefined,

        vehicle:
          typeof req.query.vehicle ===
          "string"
            ? req.query.vehicle
            : undefined,

        startDate:
          typeof req.query.startDate ===
          "string"
            ? req.query.startDate
            : undefined,

        endDate:
          typeof req.query.endDate ===
          "string"
            ? req.query.endDate
            : undefined
      });

    return res.json({
      success: true,
      data: occurrences
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message:
        "Erro ao listar ocorrências."
    });
  }
}

export async function getOccurrence(
  req: Request,
  res: Response
) {
  try {
    const { id } =
      req.params as {
        id: string;
      };

    const occurrence =
      await getOccurrenceById(id);

    if (!occurrence) {
      return res.status(404).json({
        success: false,
        message:
          "Ocorrência não encontrada."
      });
    }

    return res.json({
      success: true,
      data: occurrence
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message:
        "Erro ao consultar ocorrência."
    });
  }
}

export async function create(
  req: Request,
  res: Response
) {
  try {
    const userId =
      req.user?.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message:
          "Usuário não autenticado."
      });
    }

    const occurrence =
      await createOccurrence(
        req.body,
        userId
      );

    return res.status(201).json({
      success: true,
      data: occurrence
    });
  } catch (error) {
    console.error(error);

    return res.status(400).json({
      success: false,
      message:
        "Não foi possível criar a ocorrência."
    });
  }
}

export async function update(
  req: Request,
  res: Response
) {
  try {
    const { id } =
      req.params as {
        id: string;
      };

    const occurrence =
      await updateOccurrence(
        id,
        req.body
      );

    if (!occurrence) {
      return res.status(404).json({
        success: false,
        message:
          "Ocorrência não encontrada."
      });
    }

    return res.json({
      success: true,
      data: occurrence
    });
  } catch (error) {
    console.error(error);

    return res.status(400).json({
      success: false,
      message:
        "Não foi possível atualizar a ocorrência."
    });
  }
}

export async function updateStatus(
  req: Request,
  res: Response
) {
  try {
    const { id } =
      req.params as {
        id: string;
      };

    const occurrence =
      await updateOccurrenceStatus(
        id,
        req.body.status
      );

    if (!occurrence) {
      return res.status(404).json({
        success: false,
        message:
          "Ocorrência não encontrada."
      });
    }

    return res.json({
      success: true,
      data: occurrence
    });
  } catch (error) {
    console.error(error);

    return res.status(400).json({
      success: false,
      message:
        "Não foi possível alterar o status."
    });
  }
}

export async function remove(
  req: Request,
  res: Response
) {
  try {
    const { id } =
      req.params as {
        id: string;
      };

    const occurrence =
      await deleteOccurrence(id);

    if (!occurrence) {
      return res.status(404).json({
        success: false,
        message:
          "Ocorrência não encontrada."
      });
    }

    return res.json({
      success: true,
      message:
        "Ocorrência excluída com sucesso."
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message:
        "Não foi possível excluir a ocorrência."
    });
  }
}