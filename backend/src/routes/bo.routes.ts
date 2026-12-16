import { Router } from "express";

import {
  create,
  getBulletin,
  listBulletins,
  remove,
  update,
  updateStatus
} from "../controllers/bo.controller.js";

import { authMiddleware } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/role.middleware.js";

const router = Router();

router.use(authMiddleware);

router.get(
  "/",
  requireRole("ADMIN", "GESTOR", "AGENTE", "AUDITOR"),
  listBulletins
);

router.get(
  "/:id",
  requireRole("ADMIN", "GESTOR", "AGENTE", "AUDITOR"),
  getBulletin
);

router.post(
  "/",
  requireRole("ADMIN", "GESTOR", "AGENTE"),
  create
);

router.put(
  "/:id",
  requireRole("ADMIN", "GESTOR"),
  update
);

router.patch(
  "/:id/status",
  requireRole("ADMIN", "GESTOR", "AGENTE"),
  updateStatus
);

router.delete(
  "/:id",
  requireRole("ADMIN"),
  remove
);

export default router;