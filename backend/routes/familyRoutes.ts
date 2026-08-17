import { Router } from "express";
import { getFamily, createFamily, inviteMember, getMembers } from "../controllers/familyController";

const router = Router();

router.get("/", getFamily);
router.post("/create", createFamily);
router.post("/invite", inviteMember);
router.get("/members", getMembers);

export default router;
