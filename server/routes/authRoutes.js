import { Router } from "express";
import { syncProfile } from "../controllers/authController.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = Router();
router.post("/sync", requireAuth, syncProfile);
export default router;
