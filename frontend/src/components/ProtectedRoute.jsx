import React from "react";
import { Navigate } from "react-router-dom";
import authService from "../services/authService";

const ProtectedRoute = ({ component: Component }) => {
  const isAuthenticated = authService.isAuthenticated();
  return isAuthenticated ? <Component /> : <Navigate to="/admin/login" />;
};

export default ProtectedRoute;
