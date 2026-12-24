import React from "react";
import { screen, fireEvent } from "@testing-library/react";
import SearchResults from "../components/SearchResults/SearchResults";
import { renderWithProviders } from "./testUtils";

const songs = [
  {
    id: "1",
    title: "Canción de prueba",
    artist: "Artista de prueba",
    album: "Álbum de prueba",
    duration: "2024"
  },
  {
    id: "2",
    title: "Segunda canción",
    artist: "Segundo artista",
    album: "Segundo álbum",
    duration: "2025"
  }
];

function renderResults() {
  return renderWithProviders(<SearchResults />, {
    preloadedState: {
      search: {
        results: songs,
        searchTerm: "Prueba",
        loading: false,
        error: null,
        requestId: null
      }
    }
  });
}

describe("SearchResults", () => {
  test("Renderiza la lista de resultados", () => {
    renderResults();

    expect(screen.getByText("Canción de prueba")).toBeInTheDocument();
    expect(screen.getByText("Segunda canción")).toBeInTheDocument();
  });

  test("Muestra el artista, álbum, año y enlace de detalles", () => {
    renderResults();

    expect(screen.getByText("Artista de prueba")).toBeInTheDocument();
    expect(screen.getByText("Álbum de prueba")).toBeInTheDocument();
    expect(screen.getByText("2024")).toBeInTheDocument();

    expect(
      screen.getAllByRole("link", { name: "Ver detalles" })[0]
    ).toHaveAttribute("href", "/song/1");
  });

  test("Agrega una canción a la biblioteca", () => {
    const { store } = renderResults();

    fireEvent.click(
      screen.getAllByRole("button", {
        name: "Agregar a mi biblioteca"
      })[0]
    );

    expect(store.getState().library).toEqual([songs[0]]);
  });

  test("Evita agregar canciones duplicadas", () => {
    const { store } = renderResults();

    const button = screen.getAllByRole("button", {
      name: "Agregar a mi biblioteca"
    })[0];

    fireEvent.click(button);
    fireEvent.click(button);

    expect(store.getState().library).toHaveLength(1);
  });
});