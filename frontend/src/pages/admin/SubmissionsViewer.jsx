import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import formsAPI from "../../services/formService";

const SubmissionsViewer = () => {
  const { formId } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, pages: 0 });
  const limit = 10;

  useEffect(() => {
    fetchFormAndSubmissions();
  }, [formId, page]);

  const fetchFormAndSubmissions = async () => {
    try {
      setLoading(true);
      setError("");

      // Fetch form details
      const formResponse = await formsAPI.getFormById(formId);
      if (formResponse.data.success) {
        setForm(formResponse.data.data);
      }

      // Fetch submissions
      const submissionsResponse = await formsAPI.getSubmissions(
        formId,
        page,
        limit
      );
      if (submissionsResponse.data.success) {
        setSubmissions(submissionsResponse.data.data);
        setPagination(submissionsResponse.data.pagination);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Error fetching submissions");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatAnswerValue = (value) => {
    if (typeof value === "boolean") {
      return value ? "Yes" : "No";
    }
    if (value === null || value === undefined || value === "") {
      return "(Not answered)";
    }
    return value.toString();
  };

  const exportToCSV = () => {
    if (!form || submissions.length === 0) return;

    // Create CSV headers
    const headers = ["Submission ID", "Submitted At", "IP Address"];
    form.fields.forEach((field) => {
      headers.push(field.label);
    });

    // Create CSV rows
    const rows = submissions.map((submission) => {
      const row = [
        submission._id,
        formatDate(submission.submittedAt),
        submission.ipAddress || "N/A",
      ];

      form.fields.forEach((field) => {
        const answer = submission.answers.get
          ? submission.answers.get(field.name)
          : submission.answers[field.name];
        row.push(formatAnswerValue(answer));
      });

      return row;
    });

    // Convert to CSV string
    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.map((cell) => `"${cell}"`).join(",")),
    ].join("\n");

    // Download
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${form.title.replace(
      /\s+/g,
      "-"
    )}-submissions-${Date.now()}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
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
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-6xl mx-auto p-6">
          <div className="text-center py-12">
            <p className="text-red-600 text-lg">Form not found</p>
            <button
              onClick={() => navigate("/admin/forms")}
              className="mt-4 text-blue-600 hover:text-blue-800 font-medium"
            >
              Back to Forms
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto p-6">
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{form.title}</h1>
            <p className="text-gray-600 mt-2">Form Submissions</p>
            <p className="text-sm text-gray-500 mt-1">
              Total submissions: {pagination.total}
            </p>
          </div>
          <div className="flex gap-4">
            {submissions.length > 0 && (
              <button
                onClick={exportToCSV}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition"
              >
                Export to CSV
              </button>
            )}
            <button
              onClick={() => navigate("/admin/forms")}
              className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition"
            >
              Back to Forms
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            {error}
          </div>
        )}

        {/* Submissions List */}
        {submissions.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            <p className="mt-4 text-gray-500 text-lg">No submissions yet</p>
            <p className="text-gray-400 text-sm mt-2">
              Submissions will appear here once users fill out the form
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {submissions.map((submission, index) => (
              <div
                key={submission._id}
                className="bg-white rounded-lg shadow-md p-6"
              >
                {/* Submission Header */}
                <div className="flex justify-between items-start mb-4 pb-4 border-b">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      Submission #{(page - 1) * limit + index + 1}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">
                      Submitted: {formatDate(submission.submittedAt)}
                    </p>
                    {submission.ipAddress && (
                      <p className="text-xs text-gray-400 mt-1">
                        IP: {submission.ipAddress}
                      </p>
                    )}
                  </div>
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                    Completed
                  </span>
                </div>

                {/* Submission Answers */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {form.fields
                    .sort((a, b) => a.order - b.order)
                    .map((field) => {
                      const answer = submission.answers.get
                        ? submission.answers.get(field.name)
                        : submission.answers[field.name];

                      return (
                        <div
                          key={field._id}
                          className="bg-gray-50 p-4 rounded-lg"
                        >
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            {field.label}
                            {field.required && (
                              <span className="text-red-600 ml-1">*</span>
                            )}
                          </label>
                          <p className="text-gray-900">
                            {formatAnswerValue(answer)}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            Type: {field.type}
                          </p>
                        </div>
                      );
                    })}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {pagination.pages > 1 && (
          <div className="mt-8 flex justify-center items-center gap-4">
            <button
              onClick={() => setPage(page - 1)}
              disabled={page === 1}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            <span className="text-gray-700">
              Page {page} of {pagination.pages}
            </span>
            <button
              onClick={() => setPage(page + 1)}
              disabled={page === pagination.pages}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SubmissionsViewer;
