import { Router } from "express";
import { chatAI, budgetAnalysis } from "../controllers/aiController";

const router = Router();

router.post("/chat", chatAI);
router.post("/budget-analysis", budgetAnalysis);

export default router;
