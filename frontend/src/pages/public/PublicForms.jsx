import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import formsAPI from "../../services/formService";
import authService from "../../services/authService";

const PublicForms = () => {
  const [forms, setForms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const isAdmin = authService.isAuthenticated();

  useEffect(() => {
    fetchForms();
  }, []);

  const fetchForms = async () => {
    try {
      const response = await formsAPI.getPublicForms();
      if (response.data.success) {
        setForms(response.data.data);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Error fetching forms");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Form Builder</h1>
          <div className="flex gap-4">
            {isAdmin ? (
              <button
                onClick={() => navigate("/admin/forms")}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
              >
                Admin Panel
              </button>
            ) : (
              <button
                onClick={() => navigate("/admin/login")}
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                Admin Login
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6">
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Available Forms
          </h2>
          <p className="text-gray-600 text-lg">Select a form to get started</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            {error}
          </div>
        )}

        {forms.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <p className="text-gray-500 text-lg">No forms available</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {forms.map((form) => (
              <div
                key={form._id}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition p-6 cursor-pointer"
                onClick={() => navigate(`/forms/${form._id}/fill`)}
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {form.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {form.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">
                    {form.fields.length} fields
                  </span>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition">
                    Fill Form
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PublicForms;
