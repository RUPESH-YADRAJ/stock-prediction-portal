import { useContext } from "react";
import { AuthContext } from "./AuthProvider";
import { Navigate, NavigationType } from "react-router-dom";

const PublicRoute = ({ children }) => {
  const { isLoggedIn } = useContext(AuthContext);
  return !isLoggedIn ? children : <Navigate to="/dashboard" />;
};

export default PublicRoute;
