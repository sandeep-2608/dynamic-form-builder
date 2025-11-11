import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import formsAPI from "../../services/formService";
import FormField from "./FormField";

const FormRenderer = () => {
  const { formId } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [validationErrors, setValidationErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    fetchForm();
  }, [formId]);

  const fetchForm = async () => {
    try {
      const response = await formsAPI.getPublicForm(formId);
      if (response.data.success) {
        const fetchedForm = response.data.data;
        setForm(fetchedForm);
        // Initialize answers
        const initialAnswers = {};
        fetchedForm.fields.forEach((field) => {
          if (field.type === "checkbox") {
            initialAnswers[field.name] = false; //  Boolean default
          } else {
            initialAnswers[field.name] = ""; // String default for others
          }
        });
        setAnswers(initialAnswers);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Error fetching form");
    } finally {
      setLoading(false);
    }
  };

  const handleFieldChange = (fieldName, value) => {
    setAnswers({ ...answers, [fieldName]: value });
    // Clear validation error for this field
    if (validationErrors[fieldName]) {
      const newErrors = { ...validationErrors };
      delete newErrors[fieldName];
      setValidationErrors(newErrors);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setValidationErrors({});

    try {
      const response = await formsAPI.submitForm(formId, answers);
      if (response.data.success) {
        setSubmitted(true);
      }
    } catch (err) {
      if (err.response?.data?.errors) {
        const errors = {};
        err.response.data.errors.forEach((errorMsg) => {
          // Parse error messages to extract field names
          Object.keys(answers).forEach((fieldName) => {
            if (errorMsg.includes(fieldName)) {
              errors[fieldName] = errorMsg;
            }
          });
        });
        setValidationErrors(errors);
      }
      setError(err.response?.data?.message || "Error submitting form");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!form) {
    return <div className="text-center py-12">Form not found</div>;
  }

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-8 rounded-lg text-center">
          <h2 className="text-2xl font-bold mb-2">Thank you!</h2>
          <p className="mb-6">Your form has been submitted successfully.</p>
          <button
            onClick={() => navigate("/forms")}
            className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-lg"
          >
            Back to Forms
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{form.title}</h1>
        <p className="text-gray-600">{form.description}</p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-lg shadow-md p-8 space-y-8"
      >
        {form.fields
          .sort((a, b) => a.order - b.order)
          .map((field) => (
            <FormField
              key={field._id}
              field={field}
              value={answers[field.name]}
              onChange={(value) => handleFieldChange(field.name, value)}
              error={validationErrors[field.name]}
            />
          ))}

        <div className="flex gap-4 pt-4 border-t">
          <button
            type="submit"
            disabled={submitting}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition disabled:opacity-50"
          >
            {submitting ? "Submitting..." : "Submit"}
          </button>
          <button
            type="button"
            onClick={() => navigate("/forms")}
            className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 px-6 rounded-lg transition"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default FormRenderer;
