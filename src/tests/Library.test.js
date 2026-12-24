import React from "react";
import { screen, fireEvent } from "@testing-library/react";
import Library from "../components/Library/Library";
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

describe("Library", () => {
  test("Renderiza las canciones guardadas", () => {
    renderWithProviders(<Library />, {
      preloadedState: { library: songs }
    });

    expect(screen.getByText("Canción de prueba")).toBeInTheDocument();
    expect(screen.getByText("Segunda canción")).toBeInTheDocument();

    expect(
      screen.getAllByRole("button", { name: "Eliminar" })
    ).toHaveLength(2);
  });

  test("Elimina una canción de la biblioteca", () => {
    const { store } = renderWithProviders(<Library />, {
      preloadedState: { library: songs }
    });

    fireEvent.click(
      screen.getAllByRole("button", { name: "Eliminar" })[0]
    );

    expect(
      screen.queryByText("Canción de prueba")
    ).not.toBeInTheDocument();

    expect(screen.getByText("Segunda canción")).toBeInTheDocument();

    expect(store.getState().library).toEqual([songs[1]]);
  });

  test("Muestra el mensaje cuando la biblioteca está vacía", () => {
    renderWithProviders(<Library />);

    expect(
      screen.getByText("Aún no has agregado canciones a tu biblioteca.")
    ).toBeInTheDocument();
  });
});