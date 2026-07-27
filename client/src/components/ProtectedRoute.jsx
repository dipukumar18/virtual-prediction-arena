import { Navigate, Outlet, useLocation } from "react-router-dom";

function ProtectedRoute({ adminOnly = false }) {
  const location = useLocation();
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  if (!token) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  if (adminOnly && user?.role !== "admin") return <Navigate to="/game" replace />;

  return <Outlet />;
}

export default ProtectedRoute;
