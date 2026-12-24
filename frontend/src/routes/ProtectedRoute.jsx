import { Navigate, Outlet, useLocation } from "react-router-dom";
import { getCurrentUser, ROLE } from "../utils/permissions";

export default function ProtectedRoute({ children, roles }) {
  const location = useLocation();
  const user = getCurrentUser();
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/dashboard" replace />;
  return children || <Outlet />;
}
