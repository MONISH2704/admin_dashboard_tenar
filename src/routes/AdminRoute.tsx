import { Navigate } from "react-router-dom";
import { JSX } from "react";

interface AdminRouteProps {
  children: JSX.Element;
}

export default function AdminRoute({ children }: AdminRouteProps) {
  const raw = localStorage.getItem("auth");
  const auth = raw ? JSON.parse(raw) : null;

  if (!auth?.token || auth?.role !== "admin") {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}