import {
  createContext,
  useContext,
  useState,
} from "react";

interface AuthContextData {

  autenticado: boolean;

  login: () => void;

  logout: () => void;
}

interface Props {

  children:
    React.ReactNode;
}

const AuthContext =
  createContext(
    {} as AuthContextData
  );

function AuthProvider({
  children,
}: Props) {

  const [autenticado, setAutenticado] =
    useState(
      localStorage.getItem(
        "usuarioLogado"
      ) === "true"
    );

  function login() {

    localStorage.setItem(
      "usuarioLogado",
      "true"
    );

    setAutenticado(true);
  }

  function logout() {

    localStorage.removeItem(
      "usuarioLogado"
    );

    setAutenticado(false);
  }

  return (

    <AuthContext.Provider
      value={{
        autenticado,
        login,
        logout,
      }}
    >

      {children}

    </AuthContext.Provider>
  );
}

function useAuth() {

  return useContext(
    AuthContext
  );
}

export {
  AuthProvider,
  useAuth,
};