import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("application shell", () => {
  it("renders the foundation placeholder route", () => {
    render(
      <BrowserRouter>
        <App />
      </BrowserRouter>,
    );

    expect(screen.getByRole("heading", { name: "XinKit" })).toBeInTheDocument();
  });
});
