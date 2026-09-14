import { Router } from "express";

import {
  create,
  getUser,
  listByRole,
  listUsers,
  remove,
  update,
  updateStatus
} from "../controllers/user.controller.js";

import { authMiddleware } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/role.middleware.js";

const router = Router();

router.get(
  "/me",
  authMiddleware,
  (req, res) => {
    res.status(200).json({
      success: true,
      data: {
        userId: req.user?.userId,
        role: req.user?.role
      }
    });
  }
);

router.get(
  "/",
  authMiddleware,
  requireRole(
    "ADMIN",
    "GESTOR",
    "AUDITOR"
  ),
  listUsers
);

router.get(
  "/role/:role",
  authMiddleware,
  requireRole(
    "ADMIN",
    "GESTOR",
    "AUDITOR"
  ),
  listByRole
);

router.get(
  "/:id",
  authMiddleware,
  requireRole(
    "ADMIN",
    "GESTOR",
    "AUDITOR"
  ),
  getUser
);

router.post(
  "/",
  authMiddleware,
  requireRole("ADMIN"),
  create
);

router.put(
  "/:id",
  authMiddleware,
  requireRole("ADMIN"),
  update
);

router.patch(
  "/:id/status",
  authMiddleware,
  requireRole("ADMIN"),
  updateStatus
);

router.delete(
  "/:id",
  authMiddleware,
  requireRole("ADMIN"),
  remove
);

export default router;