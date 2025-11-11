import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  sanitizeFormInput,
  handleValidationErrors,
} from "../middleware/sanitizationMiddleware.js";
import {
  createForm,
  deleteForm,
  getAllForms,
  getFormById,
  updateForm,
} from "../controllers/formController.js";
import {
  addField,
  deleteField,
  reorderFields,
  updateField,
} from "../controllers/fieldController.js";

const router = express.Router();

// Apply auth middleware to all admin routes
router.use(authMiddleware);

// Form routes
router.post("/forms", sanitizeFormInput, handleValidationErrors, createForm);
router.get("/forms", getAllForms);
router.get("/forms/:id", getFormById);
router.put("/forms/:id", sanitizeFormInput, handleValidationErrors, updateForm);
router.delete("/forms/:id", deleteForm);

// Field routes
router.put("/forms/:formId/fields/reorder", reorderFields);
router.put("/forms/:formId/fields/:fieldId", updateField);
router.post("/forms/:formId/fields", addField);
router.delete("/forms/:formId/fields/:fieldId", deleteField);

export default router;
