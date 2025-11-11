import { body, validationResult } from "express-validator";

export const sanitizeFormInput = [
  body("title").trim().escape(),
  body("description").trim().escape(),
  body("fields.*.label").trim().escape(),
  body("fields.*.name").trim().escape(),
  body("fields.*.validation.regex").trim(),
];

export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation errors",
      errors: errors.array(),
    });
  }
  next();
};
