// ── Lead Routes ───────────────────────────────────────────────────
import { Router } from "express";
import {
  createLead,
  getAllLeads,
  updateLeadStatus,
  deleteLead,
  getLeadStats,
} from "../controllers/leads.controller.js";
import {
  validateCreateLead,
  validateUpdateStatus,
} from "../middleware/validate.js";

const router = Router();

// Dashboard stats — placed before /:id to avoid param conflict
router.get("/stats", getLeadStats);

// CRUD
router.post("/", validateCreateLead, createLead);
router.get("/", getAllLeads);
router.patch("/:id/status", validateUpdateStatus, updateLeadStatus);
router.delete("/:id", deleteLead);

export default router;
