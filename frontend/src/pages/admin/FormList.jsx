import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import formsAPI from "../../services/formService";
import authService from "../../services/authService";

const FormList = () => {
  const [forms, setForms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchForms();
  }, []);

  const fetchForms = async () => {
    try {
      setLoading(true);
      const response = await formsAPI.getAllForms();
      if (response.data.success) {
        setForms(response.data.data);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Error fetching forms");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this form?")) return;

    try {
      const response = await formsAPI.deleteForm(id);
      if (response.data.success) {
        setForms(forms.filter((f) => f._id !== id));
      }
    } catch (err) {
      setError(err.response?.data?.message || "Error deleting form");
    }
  };

  const handleLogout = () => {
    authService.logout();
    navigate("/admin/login");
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
          <h1 className="text-2xl font-bold text-gray-900">Admin Panel</h1>
          <div className="flex gap-4">
            <button
              onClick={() => navigate("/forms")}
              className="text-gray-600 hover:text-gray-900 font-medium"
            >
              View Public Forms
            </button>
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Forms</h2>
          <button
            onClick={() => navigate("/admin/forms/create")}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-200"
          >
            Create Form
          </button>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            {error}
          </div>
        )}

        {forms.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <p className="text-gray-500 text-lg">No forms created yet</p>
            <button
              onClick={() => navigate("/admin/forms/create")}
              className="mt-4 text-blue-600 hover:text-blue-800 font-medium"
            >
              Create your first form
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {forms.map((form) => (
              <div
                key={form._id}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition"
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {form.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-2">
                  {form.description}
                </p>
                <p className="text-sm text-gray-500 mb-4">
                  Fields: {form.fields.length}
                </p>
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => navigate(`/admin/forms/${form._id}`)}
                    className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded transition duration-200"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => navigate(`/admin/forms/${form._id}/fields`)}
                    className="bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded transition duration-200"
                  >
                    Manage Fields
                  </button>
                  <button
                    onClick={() =>
                      navigate(`/admin/forms/${form._id}/submissions`)
                    }
                    className="bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded transition duration-200"
                  >
                    View Submissions
                  </button>
                  <button
                    onClick={() => handleDelete(form._id)}
                    className="bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded transition duration-200"
                  >
                    Delete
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

export default FormList;
