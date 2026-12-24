import React from "react";
import { screen, fireEvent, within } from "@testing-library/react";
import axios from "axios";
import App from "../App";
import { renderWithProviders } from "./testUtils";

jest.mock("axios");

const album = {
  idAlbum: "1",
  strAlbum: "Álbum de prueba",
  strArtist: "Artista de prueba",
  intYearReleased: "2024"
};

beforeEach(() => {
  jest.resetAllMocks();

  axios.get.mockResolvedValue({
    data: { album: [album] }
  });
});

function searchArtist() {
  fireEvent.change(screen.getByRole("textbox"), {
    target: { value: "Artista de prueba" }
  });

  fireEvent.click(
    screen.getByRole("button", { name: "Buscar" })
  );
}

describe("App", () => {
  test("Renderiza los componentes principales", () => {
    renderWithProviders(<App />);

    expect(
      screen.getByRole("heading", { name: "Biblioteca Musical" })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: "Buscar" })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: "Mi biblioteca" })
    ).toBeInTheDocument();
  });

  test("Busca canciones y muestra los resultados", async () => {
    renderWithProviders(<App />);

    searchArtist();

    expect(
      await screen.findByText("Artista de prueba")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Resultados de búsqueda")
    ).toBeInTheDocument();
  });

  test("Agrega y elimina una canción de la biblioteca", async () => {
    renderWithProviders(<App />);

    searchArtist();

    fireEvent.click(
      await screen.findByRole("button", {
        name: "Agregar a mi biblioteca"
      })
    );

    const library = within(
      screen.getByRole("heading", { name: "Mi biblioteca" }).parentElement
    );

    expect(
      library.getByText("Artista de prueba")
    ).toBeInTheDocument();

    fireEvent.click(
      library.getByRole("button", { name: "Eliminar" })
    );

    expect(
      library.getByText("Aún no has agregado canciones a tu biblioteca.")
    ).toBeInTheDocument();
  });

  test("Muestra un mensaje cuando no hay resultados", async () => {
    axios.get.mockResolvedValueOnce({
      data: { album: null }
    });

    renderWithProviders(<App />);

    searchArtist();

    expect(
      await screen.findByText(
        "No se encontraron resultados para Artista de prueba."
      )
    ).toBeInTheDocument();
  });

  test("Maneja errores de búsqueda y permite reintentar", async () => {
    axios.get.mockRejectedValueOnce(
      new Error("Error de conexión")
    );

    renderWithProviders(<App />);

    searchArtist();

    expect(
      await screen.findByText(
        "Hubo un problema al cargar los datos. Intenta nuevamente."
      )
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: "Reintentar" })
    );

    expect(
      await screen.findByText("Artista de prueba")
    ).toBeInTheDocument();

    expect(axios.get).toHaveBeenCalledTimes(2);
  });
});