import "@testing-library/jest-dom";

import {
  render,
  screen,
} from "@testing-library/react";

import {
  BrowserRouter,
} from "react-router-dom";

import Header
from "./Header";

describe(
  "Header",
  () => {

    test(
      "renderiza o nome AppTempo",
      () => {

        render(

          <BrowserRouter>

            <Header />

          </BrowserRouter>
        );

        expect(

          screen.getByText(
            /AppTempo/i
          )

        ).toBeInTheDocument();
      }
    );
  }
);