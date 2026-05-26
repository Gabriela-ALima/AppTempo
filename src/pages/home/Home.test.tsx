import "@testing-library/jest-dom";

import {
  render,
  screen,
} from "@testing-library/react";

import {
  BrowserRouter,
} from "react-router-dom";

import Home
from "./Home";

describe(
  "Home",
  () => {

    test(
      "renderiza botão Entrar",
      () => {

        render(

          <BrowserRouter>

            <Home />

          </BrowserRouter>
        );

        expect(

          screen.getByRole(
            "button",
            {
              name: /Entrar/i,
            }
          )

        ).toBeInTheDocument();
      }
    );
  }
);