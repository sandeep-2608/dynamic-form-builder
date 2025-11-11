import React, { useState } from "react";

const FIELD_TYPES = [
  "text",
  "textarea",
  "number",
  "email",
  "date",
  "checkbox",
  "radio",
  "select",
];

const FieldForm = ({ field, onSubmit, onCancel }) => {
  const [name, setName] = useState(field?.name || "");
  const [label, setLabel] = useState(field?.label || "");
  const [type, setType] = useState(field?.type || "text");
  const [required, setRequired] = useState(field?.required || false);
  const [options, setOptions] = useState(field?.options || []);
  const [validation, setValidation] = useState(field?.validation || {});
  const [optionInput, setOptionInput] = useState("");
  const [error, setError] = useState("");

  const handleAddOption = () => {
    if (!optionInput.trim()) return;
    setOptions([
      ...options,
      {
        label: optionInput,
        value: optionInput.toLowerCase().replace(/\s+/g, "_"),
      },
    ]);
    setOptionInput("");
  };

  const handleRemoveOption = (index) => {
    setOptions(options.filter((_, i) => i !== index));
  };

  const handleValidationChange = (key, value) => {
    setValidation({ ...validation, [key]: value || undefined });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !label.trim()) {
      setError("Name and label are required");
      return;
    }

    if (["radio", "select"].includes(type) && options.length === 0) {
      setError("Please add at least one option for this field type");
      return;
    }

    const newField = {
      _id: field?._id,
      name: name.trim(),
      label: label.trim(),
      type: type,
      required,
      order: field?.order || 0,
      options: ["radio", "select", "checkbox"].includes(type)
        ? options
        : undefined,
      validation: Object.keys(validation).length > 0 ? validation : undefined,
    };

    onSubmit(newField);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-lg shadow-md p-6 space-y-6"
    >
      {error && (
        <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Field Name *
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., firstName"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={!!field}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Label *
          </label>
          <input
            type="text"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder="e.g., First Name"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Type *
          </label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={!!field}
          >
            {FIELD_TYPES.map((t) => (
              <option key={t} value={t}>
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="flex items-center gap-2 mt-8">
            <input
              type="checkbox"
              checked={required}
              onChange={(e) => setRequired(e.target.checked)}
              className="w-4 h-4 text-blue-600"
            />
            <span className="text-sm font-medium text-gray-700">
              Required Field
            </span>
          </label>
        </div>
      </div>

      {["radio", "select"].includes(type) && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Options
          </label>
          <div className="flex gap-2 mb-4">
            <input
              type="text"
              value={optionInput}
              onChange={(e) => setOptionInput(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleAddOption();
                }
              }}
              placeholder="Enter option"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="button"
              onClick={handleAddOption}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
            >
              Add
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {options.map((opt, idx) => (
              <div
                key={idx}
                className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full flex items-center gap-2"
              >
                <span>{opt.label}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveOption(idx)}
                  className="text-blue-600 hover:text-blue-800 font-bold"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Checkbox field */}
      {type === "checkbox" && (
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-800">
            <strong>Note:</strong> Checkbox fields are simple yes/no toggles and
            don't require options. Users can check (true) or uncheck (false) the
            box.
          </p>
        </div>
      )}

      {["text", "textarea", "number", "email"].includes(type) && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Min Length/Value
            </label>
            <input
              type="number"
              value={validation.min || ""}
              onChange={(e) =>
                handleValidationChange(
                  "min",
                  e.target.value ? parseInt(e.target.value) : undefined
                )
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Max Length/Value
            </label>
            <input
              type="number"
              value={validation.max || ""}
              onChange={(e) =>
                handleValidationChange(
                  "max",
                  e.target.value ? parseInt(e.target.value) : undefined
                )
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Regex Pattern
            </label>
            <input
              type="text"
              value={validation.regex || ""}
              onChange={(e) =>
                handleValidationChange("regex", e.target.value || undefined)
              }
              placeholder="e.g., ^[A-Z].*"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      )}

      <div className="flex gap-4">
        <button
          type="submit"
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
        >
          {field ? "Update Field" : "Add Field"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default FieldForm;
