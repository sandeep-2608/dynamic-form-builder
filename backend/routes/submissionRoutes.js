import express from "express";
import {
  getSubmissions,
  submitForm,
} from "../controllers/submissionController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Submit a new form (public)
router.post("/forms/:formId/submit", submitForm);

// Get Submissions for a form (admin)
router.get("/admin/submissions/:formId", authMiddleware, getSubmissions);

export default router;
