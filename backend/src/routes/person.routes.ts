import { Router } from "express";

import {
  create,
  createLink,
  getPerson,
  listPeople,
  listPersonLinks,
  removeLink,
  update,
  updateStatus,
} from "../controllers/person.controller.js";

import { authMiddleware } from "../middlewares/auth.middleware.js";

import { requireRole } from "../middlewares/role.middleware.js";

const router = Router();

router.use(authMiddleware);

// Consulta
router.get(
  "/",
  requireRole("ADMIN", "GESTOR", "AGENTE", "AUDITOR"),
  listPeople,
);

router.get(
  "/:id",
  requireRole("ADMIN", "GESTOR", "AGENTE", "AUDITOR"),
  getPerson,
);

// Cadastro
router.post("/", requireRole("ADMIN", "GESTOR", "AGENTE"), create);

// Edição administrativa
router.put("/:id", requireRole("ADMIN", "GESTOR"), update);

// Situação do cadastro
router.patch("/:id/status", requireRole("ADMIN", "GESTOR"), updateStatus);

// Relacionamentos
router.get(
  "/:id/links",
  requireRole("ADMIN", "GESTOR", "AGENTE", "AUDITOR"),
  listPersonLinks,
);

router.post("/:id/links", requireRole("ADMIN", "GESTOR", "AGENTE"), createLink);

router.delete("/:id/links/:linkId", requireRole("ADMIN", "GESTOR"), removeLink);

export default router;
