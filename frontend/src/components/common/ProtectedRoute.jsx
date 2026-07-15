import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

import Loader from "./Loader";



function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();

  // Wait until the initial authentication check finishes
  if (loading) {
    return <Loader />;
  }

  // Redirect unauthenticated users
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;