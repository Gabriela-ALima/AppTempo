import {
  Navigate,
} from "react-router-dom";

interface Props {

  children:
    React.ReactNode;
}

function ProtectedRoute({
  children,
}: Props) {

  const usuarioLogado =
    localStorage.getItem(
      "usuarioLogado"
    );

  if (!usuarioLogado) {

    return (
      <Navigate to="/" />
    );
  }

  return children;
}

export default ProtectedRoute;