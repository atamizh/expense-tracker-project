import { Router } from "express";
import {
  createTransaction,
  deleteTransaction,
  getTransactions
} from "../controllers/transactionController.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = Router();
router.use(requireAuth);
router.get("/", getTransactions);
router.post("/", createTransaction);
router.delete("/:id", deleteTransaction);
export default router;
