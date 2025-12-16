import { useContext, type ReactNode } from "react";
import { AuthContext } from "../pages/admin/context/Auth";
import { Navigate } from "react-router-dom";

function RequiredAuth({ children }: { children: ReactNode }) {
  const { user } = useContext(AuthContext);
  if (!user) {
    return <Navigate to="/admin/login" />;
  }
  return children;
}

export default RequiredAuth;
