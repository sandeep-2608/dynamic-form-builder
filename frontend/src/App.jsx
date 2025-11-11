import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminLogin from "./pages/admin/AdminLogin";
import FormList from "./pages/admin/FormList";
import FormEditor from "./pages/admin/FormEditor";
import FieldManager from "./pages/admin/FieldManager";
import PublicForms from "./pages/public/PublicForms";
import FormRenderer from "./pages/public/FormRenderer";
import SubmissionsViewer from "./pages/admin/SubmissionsViewer";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin/forms"
          element={<ProtectedRoute component={FormList} />}
        />
        <Route
          path="/admin/forms/create"
          element={<ProtectedRoute component={FormEditor} />}
        />
        <Route
          path="/admin/forms/:id"
          element={<ProtectedRoute component={FormEditor} />}
        />
        <Route
          path="/admin/forms/:formId/fields"
          element={<ProtectedRoute component={FieldManager} />}
        />
        <Route
          path="/admin/forms/:formId/submissions"
          element={<ProtectedRoute component={SubmissionsViewer} />}
        />
        <Route path="/forms" element={<PublicForms />} />
        <Route path="/forms/:formId/fill" element={<FormRenderer />} />
        <Route path="/" element={<Navigate to="/forms" />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
