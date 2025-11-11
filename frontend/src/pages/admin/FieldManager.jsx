import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import formsAPI from "../../services/formService";
import FieldForm from "./FieldForm";
import DragFieldItem from "./DragFieldItem";

const FieldManager = () => {
  const { formId } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingField, setEditingField] = useState(null);
  const [reordering, setReordering] = useState(false);

  useEffect(() => {
    fetchForm();
  }, [formId]);

  const fetchForm = async () => {
    try {
      setLoading(true);
      const response = await formsAPI.getFormById(formId);
      if (response.data.success) {
        setForm(response.data.data);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Error fetching form");
    } finally {
      setLoading(false);
    }
  };

  const handleAddField = async (field) => {
    try {
      setError("");
      const response = await formsAPI.addField(formId, field);
      if (response.data.success) {
        setForm(response.data.data);
        setShowForm(false);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Error adding field");
    }
  };

  const handleUpdateField = async (field) => {
    try {
      setError("");
      const response = await formsAPI.updateField(formId, field._id, field);
      if (response.data.success) {
        setForm(response.data.data);
        setEditingField(null);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Error updating field");
    }
  };

  const handleDeleteField = async (fieldId) => {
    if (!window.confirm("Are you sure you want to delete this field?")) return;

    try {
      setError("");
      const response = await formsAPI.deleteField(formId, fieldId);
      if (response.data.success) {
        setForm(response.data.data);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Error deleting field");
    }
  };

  const moveField = async (dragIndex, hoverIndex) => {
    if (dragIndex === hoverIndex) return;

    // Get current sorted fields
    const sortedFields = [...form.fields].sort((a, b) => a.order - b.order);

    // Remove dragged item and insert at new position
    const [draggedField] = sortedFields.splice(dragIndex, 1);
    sortedFields.splice(hoverIndex, 0, draggedField);

    // Update local state immediately for smooth UX
    const updatedFields = sortedFields.map((field, index) => ({
      ...field,
      order: index,
    }));

    setForm({
      ...form,
      fields: updatedFields,
    });

    // Debounce API call
    if (window.reorderTimeout) {
      clearTimeout(window.reorderTimeout);
    }

    window.reorderTimeout = setTimeout(async () => {
      try {
        setReordering(true);
        setError("");

        // Create field orders array with correct format
        const fieldOrders = updatedFields.map((field, index) => ({
          fieldId: field._id.toString(), // Ensure it's a string
          order: index,
        }));

        console.log("Sending field orders:", fieldOrders);

        const response = await formsAPI.reorderFields(formId, fieldOrders);

        if (response.data.success) {
          setForm(response.data.data);
          console.log("Reorder successful");
        }
      } catch (err) {
        console.error("Reorder error:", err);
        setError(err.response?.data?.message || "Error reordering fields");
        // Revert to original order on error
        await fetchForm();
      } finally {
        setReordering(false);
      }
    }, 500);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!form) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-gray-500 text-lg mb-4">Form not found</p>
          <button
            onClick={() => navigate("/admin/forms")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
          >
            Back to Forms
          </button>
        </div>
      </div>
    );
  }

  const sortedFields = [...form.fields].sort((a, b) => a.order - b.order);

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-6xl mx-auto p-6">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{form.title}</h1>
              <p className="text-gray-600 mt-2">
                Manage Fields - Drag to reorder ({sortedFields.length} fields)
              </p>
            </div>
            <button
              onClick={() => navigate("/admin/forms")}
              className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-lg transition"
            >
              Back to Forms
            </button>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg flex justify-between items-center">
              <span>{error}</span>
              <button
                onClick={() => setError("")}
                className="text-red-700 hover:text-red-900 font-bold text-xl"
              >
                ×
              </button>
            </div>
          )}

          {reordering && (
            <div className="mb-6 p-4 bg-blue-100 border border-blue-400 text-blue-700 rounded-lg">
              Saving order...
            </div>
          )}

          {!showForm && !editingField && (
            <button
              onClick={() => setShowForm(true)}
              className="mb-8 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition"
            >
              Add New Field
            </button>
          )}

          {(showForm || editingField) && (
            <div className="mb-8">
              <FieldForm
                field={editingField || undefined}
                onSubmit={editingField ? handleUpdateField : handleAddField}
                onCancel={() => {
                  setShowForm(false);
                  setEditingField(null);
                  setError("");
                }}
              />
            </div>
          )}

          {sortedFields.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-lg shadow">
              <p className="text-gray-500 text-lg mb-4">No fields added yet</p>
              <button
                onClick={() => setShowForm(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg"
              >
                Add First Field
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {sortedFields.map((field, index) => (
                <DragFieldItem
                  key={field._id}
                  field={field}
                  index={index}
                  moveField={moveField}
                  onEdit={() => setEditingField(field)}
                  onDelete={() => handleDeleteField(field._id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </DndProvider>
  );
};

export default FieldManager;
