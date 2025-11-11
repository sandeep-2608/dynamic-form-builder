import express from "express";
import { getAllForms, getFormById } from "../controllers/formController.js";

const router = express.Router();

// Public form routes
router.get("/forms", getAllForms);
router.get("/forms/:id", getFormById);

export default router;
