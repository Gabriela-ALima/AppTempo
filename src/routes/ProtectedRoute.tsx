import {
  Navigate,
} from "react-router-dom";

import {
  type ReactNode,
} from "react";

import {
  useAuth,
} from "../context/AuthContext";

interface Props {

  children:
    ReactNode;
}

function ProtectedRoute({
  children,
}: Props) {

  const {
    autenticado,
  } = useAuth();

  if (!autenticado) {

    return (
      <Navigate to="/" />
    );
  }

  return children;
}

export default ProtectedRoute;