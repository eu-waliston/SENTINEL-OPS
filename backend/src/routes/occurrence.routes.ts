import { Router } from "express";

import {
  create,
  getOccurrence,
  listOccurrences,
  remove,
  update,
  updateStatus
} from "../controllers/occurrence.controller.js";

import { authMiddleware } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/role.middleware.js";

const router = Router();

router.get(
  "/",
  authMiddleware,
  requireRole(
    "ADMIN",
    "GESTOR",
    "AGENTE",
    "AUDITOR"
  ),
  listOccurrences
);

router.get(
  "/:id",
  authMiddleware,
  requireRole(
    "ADMIN",
    "GESTOR",
    "AGENTE",
    "AUDITOR"
  ),
  getOccurrence
);

router.post(
  "/",
  authMiddleware,
  requireRole(
    "ADMIN",
    "GESTOR",
    "AGENTE"
  ),
  create
);

router.put(
  "/:id",
  authMiddleware,
  requireRole(
    "ADMIN",
    "GESTOR",
    "AGENTE"
  ),
  update
);

router.patch(
  "/:id/status",
  authMiddleware,
  requireRole(
    "ADMIN",
    "GESTOR",
    "AGENTE"
  ),
  updateStatus
);

router.delete(
  "/:id",
  authMiddleware,
  requireRole(
    "ADMIN",
    "GESTOR"
  ),
  remove
);

export default router;