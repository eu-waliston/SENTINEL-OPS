// import { Router } from "express";
// import { authMiddleware } from "../middlewares/auth.middleware.js";

// const router = Router();

// router.get("/me", authMiddleware, (req, res) => {
//     res.status(200).json({
//         success: true,
//         message: "Rota protegida acessada com sucesso.",
//         data: {
//             userId: req.user?.userId,
//             role: req.user?.role
//         }
//     });
// });

// export default router;

import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/role.middleware.js";

const router = Router();

router.get(
  "/me",
  authMiddleware,
  (req, res) => {
    res.status(200).json({
      success: true,
      message: "Rota protegida acessada com sucesso.",
      data: {
        userId: req.user?.userId,
        role: req.user?.role
      }
    });
  }
);

router.get(
  "/admin",
  authMiddleware,
  requireRole("ADMIN"),
  (_req, res) => {
    res.status(200).json({
      success: true,
      message: "Área administrativa acessada."
    });
  }
);

export default router;