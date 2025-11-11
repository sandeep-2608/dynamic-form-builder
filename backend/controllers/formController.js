import Form from "../models/Form.js";

/**
 * Create a new form
 * POST /admin/forms
 */
export const createForm = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title) {
      return res.status(400).json({
        success: false,
        message: "Title is required",
        errors: ["Title cannot be empty"],
      });
    }

    const form = new Form({
      title,
      description: description || "",
      fields: [],
    });

    await form.save();

    res.status(201).json({
      success: true,
      data: form,
      message: "Form created successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating form",
      errors: [error.message],
    });
  }
};

/**
 * Get all forms
 * GET /admin/forms
 */
export const getAllForms = async (req, res) => {
  try {
    const forms = await Form.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: forms,
      message: "Forms retrieved successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error retrieving forms",
      errors: [error.message],
    });
  }
};

/**
 * Get Single Form
 * GET /admin/forms/:id
 */
export const getFormById = async (req, res) => {
  try {
    const { id } = req.params;
    const form = await Form.findById(id);

    if (!form) {
      return res.status(404).json({
        success: false,
        message: "Form not found",
        errors: ["No form found with this ID"],
      });
    }

    res.status(200).json({
      success: true,
      data: form,
      message: "Form retrieved successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error retrieving form",
      errors: [error.message],
    });
  }
};

/**
 * Update a Form using id
 * PUT /admin/forms/:id
 */
export const updateForm = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description } = req.body;

    const form = await Form.findByIdAndUpdate(
      id,
      { title, description, updatedAt: Date.now() },
      { new: true, runValidators: true }
    );

    if (!form) {
      return res.status(404).json({
        success: false,
        message: "Form not found",
        errors: ["No form found with this ID"],
      });
    }

    res.status(200).json({
      success: true,
      data: form,
      message: "Form updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating form",
      errors: [error.message],
    });
  }
};

/**
 * Delete a Form using id
 * DELETE /admin/forms/:id
 */
export const deleteForm = async (req, res) => {
  try {
    const { id } = req.params;
    const form = await Form.findByIdAndDelete(id);

    if (!form) {
      return res.status(404).json({
        success: false,
        message: "Form not found",
        errors: ["No form found with this ID"],
      });
    }

    res.status(200).json({
      success: true,
      data: { id },
      message: "Form deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting form",
      errors: [error.message],
    });
  }
};
