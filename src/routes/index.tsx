import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Home
from "../pages/home/Home";

import Dashboard
from "../pages/dashboard/Dashboard";

import Register
from "../pages/register/Register";

import List
from "../pages/list/List";

import Detail
from "../pages/detail/Detail";

import Settings
from "../pages/settings/Settings";

import ProtectedRoute
from "./ProtectedRoute";

export function AppRoutes() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/list"
          element={
            <ProtectedRoute>
              <List />
            </ProtectedRoute>
          }
        />

        <Route
          path="/detail/:id"
          element={
            <ProtectedRoute>
              <Detail />
            </ProtectedRoute>
          }
        />

        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          }
        />

      </Routes>

    </BrowserRouter>
  );
}