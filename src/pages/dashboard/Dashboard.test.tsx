import "@testing-library/jest-dom";

import {
  render,
  screen,
} from "@testing-library/react";

import {
  BrowserRouter,
} from "react-router-dom";

import Dashboard
from "./Dashboard";

describe(
  "Dashboard",
  () => {

    test(
      "renderiza loading",
      () => {

        render(

          <BrowserRouter>

            <Dashboard />

          </BrowserRouter>
        );

        expect(

          screen.getByText(
            /Carregando clima/i
          )

        ).toBeInTheDocument();
      }
    );
  }
);