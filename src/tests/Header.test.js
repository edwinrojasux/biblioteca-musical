import React from "react";
import { screen } from "@testing-library/react";
import Header from "../components/Header/Header";
import { renderWithProviders } from "./testUtils";

describe("Header", () => {
  test("Muestra el título de la aplicación", () => {
    renderWithProviders(<Header />);

    expect(
      screen.getByRole("heading", { name: "Biblioteca Musical" })
    ).toBeInTheDocument();
  });

  test("Muestra únicamente el título y el subtítulo esperado", () => {
    const { container } = renderWithProviders(<Header />);

    expect(container).toHaveTextContent(
      /^Biblioteca Musical\s*Explora y descubre tus canciones favoritas$/
    );
  });
});