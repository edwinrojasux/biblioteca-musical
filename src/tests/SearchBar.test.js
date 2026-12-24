import React from "react";
import { screen, fireEvent, waitFor } from "@testing-library/react";
import axios from "axios";
import SearchBar from "../components/SearchBar/SearchBar";
import { renderWithProviders } from "./testUtils";

jest.mock("axios");

beforeEach(() => {
  jest.clearAllMocks();

  axios.get.mockResolvedValue({
    data: { album: [] }
  });
});

describe("SearchBar", () => {
  test("Renderiza el input de búsqueda", () => {
    renderWithProviders(<SearchBar />);

    expect(screen.getByRole("textbox")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Buscar" })
    ).toBeInTheDocument();
  });

  test("Permite escribir el nombre de un artista", () => {
    renderWithProviders(<SearchBar />);

    const input = screen.getByRole("textbox");

    fireEvent.change(input, {
      target: { value: "Coldplay" }
    });

    expect(input).toHaveValue("Coldplay");
  });

  test("Ejecuta la búsqueda y muestra el estado de carga", async () => {
    const { store } = renderWithProviders(<SearchBar />);

    fireEvent.change(screen.getByRole("textbox"), {
      target: { value: "  Coldplay  " }
    });

    fireEvent.click(
      screen.getByRole("button", { name: "Buscar" })
    );

    expect(screen.getByRole("status")).toHaveTextContent("Cargando...");

    expect(axios.get).toHaveBeenCalledWith(
      "https://www.theaudiodb.com/api/v1/json/123/searchalbum.php",
      { params: { s: "Coldplay" } }
    );

    await waitFor(() => {
      expect(store.getState().search.loading).toBe(false);
    });
  });

  test("No ejecuta búsquedas con espacios vacíos", () => {
    renderWithProviders(<SearchBar />);

    fireEvent.change(screen.getByRole("textbox"), {
      target: { value: "   " }
    });

    fireEvent.click(
      screen.getByRole("button", { name: "Buscar" })
    );

    expect(axios.get).not.toHaveBeenCalled();
  });
});