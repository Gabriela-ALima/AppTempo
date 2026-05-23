import {
  createContext,
} from "react";

interface AuthContextData {

  autenticado: boolean;

  login: () => void;

  logout: () => void;
}

export const AuthContext =
  createContext(
    {} as AuthContextData
  );