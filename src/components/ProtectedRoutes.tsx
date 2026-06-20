// src/components/ProtectedRoute.tsx
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }: any) => {
  const token = localStorage.getItem("token");

  if (!token) return <Navigate to="/signin" />;

  return children;
};

export default ProtectedRoute;