import React from "react";
import { Navigate } from "react-router-dom";
import { getAuthData } from "../utils/auth";

export default function ProtectedRoute({ children, role }) {
  const auth = getAuthData();

  if (!auth) return <Navigate to="/" />;
  if (auth.role !== role) return <Navigate to="/" />;

  return children;
}
