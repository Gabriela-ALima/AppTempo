import "@testing-library/jest-dom";

import {
  render,
  screen,
  fireEvent,
} from "@testing-library/react";

import {
  BrowserRouter,
} from "react-router-dom";

import List
from "./List";

describe(
  "List",
  () => {

    test(
      "renderiza botão remover",
      () => {

        localStorage.setItem(

          "historicoCidades",

          JSON.stringify([
            {
              cidade:
                "Porto Alegre",

              estado:
                "RS",
            },
          ])
        );

        render(

          <BrowserRouter>

            <List />

          </BrowserRouter>
        );

        const botao =
          screen.getByText(
            /Remover/i
          );

        expect(
          botao
        ).toBeInTheDocument();

        fireEvent.click(
          botao
        );
      }
    );
  }
);