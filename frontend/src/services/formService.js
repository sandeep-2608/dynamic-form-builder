import axios from "axios";
import authService from "./authService";

const getApiBaseUrl = () => {
  // In Docker, using the service name
  if (import.meta.env.VITE_API_BASE_URL) {
    return import.meta.env.VITE_API_BASE_URL;
  }

  // Default for local development
  return "http://localhost:5000/api";
};

const API_BASE_URL = getApiBaseUrl();
const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use(
  (config) => {
    const token = authService.getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

const formsAPI = {
  createForm: (data) => api.post("/admin/forms", data),
  getAllForms: () => api.get("/admin/forms"),
  getFormById: (id) => api.get(`/admin/forms/${id}`),
  updateForm: (id, data) => api.put(`/admin/forms/${id}`, data),
  deleteForm: (id) => api.delete(`/admin/forms/${id}`),
  addField: (formId, field) => api.post(`/admin/forms/${formId}/fields`, field),
  updateField: (formId, fieldId, field) =>
    api.put(`/admin/forms/${formId}/fields/${fieldId}`, field),
  deleteField: (formId, fieldId) =>
    api.delete(`/admin/forms/${formId}/fields/${fieldId}`),
  reorderFields: (formId, fieldOrders) =>
    api.put(`/admin/forms/${formId}/fields/reorder`, { fieldOrders }),
  getPublicForms: () => api.get("/forms"),
  getPublicForm: (id) => api.get(`/forms/${id}`),
  submitForm: (formId, answers) => api.post(`/forms/${formId}/submit`, answers),
  getSubmissions: (formId, page = 1, limit = 10) =>
    api.get(`/admin/submissions/${formId}?page=${page}&limit=${limit}`),
};

export default formsAPI;
