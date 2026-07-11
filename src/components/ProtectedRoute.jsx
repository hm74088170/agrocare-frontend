import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const expert = localStorage.getItem("expert");

  if (!expert) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;