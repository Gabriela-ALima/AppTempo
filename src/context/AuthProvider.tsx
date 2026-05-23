import {
  useState,
} from "react";

import type {
  ReactNode,
} from "react";

import {
  AuthContext,
} from "./AuthContext";

interface Props {

  children: ReactNode;
}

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

export default AuthProvider;