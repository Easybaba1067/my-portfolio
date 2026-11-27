import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

window.scrollTo = jest.fn();

test("renders the not found page for unknown routes", () => {
  render(
    <MemoryRouter initialEntries={["/unknown-route"]}>
      <App />
    </MemoryRouter>,
  );

  expect(
    screen.getByRole("heading", { name: /this page took a wrong turn/i }),
  ).toBeInTheDocument();
});
