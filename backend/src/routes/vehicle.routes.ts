import { Router } from 'express';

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

import {
  create,
  getByPlate,
  getVehicle,
  listVehicles,
  remove,
  update,
  updateStatus
} from "../controllers/vehicle.controller.js";

import { authMiddleware } from '../middlewares/auth.middleware.js';
import { requireRole } from '../middlewares/role.middleware.js';

const router = Router();

router.get('/', authMiddleware, requireRole("ADMIN", "GESTOR", "AGENTE", "AUDITOR"), listVehicles);
router.get("/plate/:plate", authMiddleware, requireRole("ADMIN", "GESTOR", "AGENTE", "AUDITOR"), getByPlate)
router.post('/', authMiddleware, requireRole("ADMIN", "GESTOR"), create);
router.put('/:id', authMiddleware, requireRole("ADMIN", "GESTOR"), update);
router.patch('/:id/status', authMiddleware, requireRole("ADMIN", "GESTOR"), updateStatus);
router.delete('/:id', authMiddleware, requireRole("ADMIN"), remove);

export default router;