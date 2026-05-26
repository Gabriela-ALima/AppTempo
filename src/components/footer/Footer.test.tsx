import "@testing-library/jest-dom";

import {
  render,
  screen,
} from "@testing-library/react";

import Footer
from "./Footer";

describe(
  "Footer",
  () => {

    test(
      "renderiza copyright",
      () => {

        render(
          <Footer />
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