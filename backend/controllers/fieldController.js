import Form from "../models/Form.js";

/**
 * Create a new field for a form
 * POST /admin/forms/:formId/fields
 */
export const addField = async (req, res) => {
  try {
    const { formId } = req.params;
    const fieldData = req.body;

    // Validate field name uniqueness within form
    const form = await Form.findById(formId);
    if (!form) {
      return res.status(404).json({
        success: false,
        message: "Form not found",
        errors: ["No form found with this ID"],
      });
    }

    const fieldExists = form.fields.some((f) => f.name === fieldData.name);
    if (fieldExists) {
      return res.status(400).json({
        success: false,
        message: "Field name already exists",
        errors: ["Field name must be unique within the form"],
      });
    }

    // Set order to be last
    const order = form.fields.length;
    fieldData.order = order;

    form.fields.push(fieldData);
    form.updatedAt = Date.now();
    await form.save();

    res.status(201).json({
      success: true,
      data: form,
      message: "Field added successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error adding field",
      errors: [error.message],
    });
  }
};

/**
 * Update a specific field for a form
 * PUT /admin/forms/:formId/fields/:fieldId
 */
export const updateField = async (req, res) => {
  try {
    const { formId, fieldId } = req.params;
    const fieldData = req.body;

    const form = await Form.findById(formId);
    if (!form) {
      return res.status(404).json({
        success: false,
        message: "Form not found",
        errors: ["No form found with this ID"],
      });
    }

    const fieldIndex = form.fields.findIndex(
      (f) => f._id.toString() === fieldId
    );
    if (fieldIndex === -1) {
      return res.status(404).json({
        success: false,
        message: "Field not found",
        errors: ["No field found with this ID"],
      });
    }

    // Check name uniqueness (if name changed)
    if (fieldData.name !== form.fields[fieldIndex].name) {
      const nameExists = form.fields.some((f) => f.name === fieldData.name);
      if (nameExists) {
        return res.status(400).json({
          success: false,
          message: "Field name already exists",
          errors: ["Field name must be unique within the form"],
        });
      }
    }

    form.fields[fieldIndex] = { ...form.fields[fieldIndex], ...fieldData };
    form.updatedAt = Date.now();
    await form.save();

    res.status(200).json({
      success: true,
      data: form,
      message: "Field updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating field",
      errors: [error.message],
    });
  }
};

/**
 * Delete a specific field for a form
 * DELETE /admin/forms/:formId/fields/:fieldId
 */
export const deleteField = async (req, res) => {
  try {
    const { formId, fieldId } = req.params;

    const form = await Form.findById(formId);
    if (!form) {
      return res.status(404).json({
        success: false,
        message: "Form not found",
        errors: ["No form found with this ID"],
      });
    }

    const fieldIndex = form.fields.findIndex(
      (f) => f._id.toString() === fieldId
    );
    if (fieldIndex === -1) {
      return res.status(404).json({
        success: false,
        message: "Field not found",
        errors: ["No field found with this ID"],
      });
    }

    form.fields.splice(fieldIndex, 1);

    // Reorder remaining fields
    form.fields.forEach((field, index) => {
      field.order = index;
    });

    form.updatedAt = Date.now();
    await form.save();

    res.status(200).json({
      success: true,
      data: form,
      message: "Field deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting field",
      errors: [error.message],
    });
  }
};

/**
 * Reorder fields within a form
 * PUT /admin/forms/:formId/fields/reorder
 */
export const reorderFields = async (req, res) => {
  try {
    const { formId } = req.params;
    const { fieldOrders } = req.body; // Array of { fieldId, order }

    // Validate request
    if (!fieldOrders || !Array.isArray(fieldOrders)) {
      return res.status(400).json({
        success: false,
        message: "Invalid field orders",
        errors: ["fieldOrders must be an array"],
      });
    }

    const form = await Form.findById(formId);
    if (!form) {
      return res.status(404).json({
        success: false,
        message: "Form not found",
        errors: ["No form found with this ID"],
      });
    }

    // Create a map of field IDs to their new order
    const orderMap = new Map();
    fieldOrders.forEach(({ fieldId, order }) => {
      // Ensure fieldId is a string
      const fieldIdStr = String(fieldId);
      orderMap.set(fieldIdStr, Number(order));
    });

    console.log("Order map:", orderMap);

    // Update field orders
    let updatedCount = 0;
    form.fields.forEach((field) => {
      const fieldIdStr = field._id.toString();
      if (orderMap.has(fieldIdStr)) {
        field.order = orderMap.get(fieldIdStr);
        updatedCount++;
      }
    });

    console.log(`Updated ${updatedCount} fields`);

    // Check if all fields were updated
    if (updatedCount !== fieldOrders.length) {
      console.warn("Warning: Not all fields were updated");
    }

    // Sort by new order
    form.fields.sort((a, b) => a.order - b.order);

    // Normalize order (0, 1, 2, ...)
    form.fields.forEach((field, index) => {
      field.order = index;
    });
    form.updatedAt = Date.now();
    await form.save();

    res.status(200).json({
      success: true,
      data: form,
      message: "Fields reordered successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error reordering fields",
      errors: [error.message],
    });
  }
};
