import Form from "../models/Form.js";
import Submission from "../models/Submission.js";
import { validateFormSubmission } from "../validators/formValidator.js";

/**
 * Submit a form
 * POST /forms/:formId/submit
 */
export const submitForm = async (req, res) => {
  try {
    const { formId } = req.params;
    const answers = req.body;

    const form = await Form.findById(formId);
    if (!form) {
      return res.status(404).json({
        success: false,
        message: "Form not found",
        errors: ["No form found with this ID"],
      });
    }

    // Validate answers
    const { error, value } = validateFormSubmission(answers, form.fields);
    if (error) {
      const errors = error.details.map((e) => e.message);
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors,
      });
    }

    // Create submission
    const submission = new Submission({
      formId,
      answers: value,
      ipAddress: req.ip,
    });

    await submission.save();

    res.status(201).json({
      success: true,
      data: submission,
      message: "Form submitted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error submitting form",
      errors: [error.message],
    });
  }
};

/**
 * Get Form Submissions
 * GET /admin/submissions/:formId
 */
export const getSubmissions = async (req, res) => {
  try {
    const { formId } = req.params;
    const { page = 1, limit = 10 } = req.query;

    const form = await Form.findById(formId);
    if (!form) {
      return res.status(404).json({
        success: false,
        message: "Form not found",
        errors: ["No form found with this ID"],
      });
    }

    const skip = (page - 1) * limit;
    const submissions = await Submission.find({ formId })
      .sort({ submittedAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Submission.countDocuments({ formId });

    res.status(200).json({
      success: true,
      data: submissions,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit),
      },
      message: "Submissions retrieved successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error retrieving submissions",
      errors: [error.message],
    });
  }
};
