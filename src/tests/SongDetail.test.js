import React from "react";
import { screen, fireEvent } from "@testing-library/react";
import axios from "axios";
import App from "../App";
import { renderWithProviders } from "./testUtils";

jest.mock("axios");

const album = {
  strAlbum: "Álbum de prueba",
  strArtist: "Artista de prueba",
  intYearReleased: "2024",
  strAlbumThumb: "/portada-prueba.png",
  strDescriptionEN: "Descripción del álbum de prueba."
};

beforeEach(() => {
  jest.resetAllMocks();

  axios.get.mockResolvedValue({
    data: { album: [album] }
  });
});

function renderDetail() {
  return renderWithProviders(<App />, {
    route: "/song/1"
  });
}

describe("SongDetail", () => {
  test("Muestra la carga y los detalles del álbum", async () => {
    renderDetail();

    expect(screen.getByText("Cargando...")).toBeInTheDocument();

    expect(
      await screen.findByText("Artista de prueba")
    ).toBeInTheDocument();

    expect(screen.getByText("2024")).toBeInTheDocument();

    expect(
      screen.getByRole("img", { name: "Álbum de prueba" })
    ).toHaveAttribute("src", "/portada-prueba.png");

    expect(
      screen.getByText("Descripción del álbum de prueba.")
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("link", { name: /Volver a resultados/i })
    );

    expect(screen.getByRole("textbox")).toBeInTheDocument();
  });

  test("Muestra un mensaje cuando no existe información", async () => {
    axios.get.mockResolvedValueOnce({
      data: { album: [] }
    });

    renderDetail();

    expect(
      await screen.findByText("No se encontró información del álbum.")
    ).toBeInTheDocument();
  });

  test("Maneja errores y permite reintentar", async () => {
    axios.get.mockRejectedValueOnce(
      new Error("Error de conexión")
    );

    renderDetail();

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

  test("Renderiza un álbum sin información opcional", async () => {
    axios.get.mockResolvedValueOnce({
      data: {
        album: [
          {
            strAlbum: "Álbum sin información",
            strArtist: "Artista de prueba"
          }
        ]
      }
    });

    renderDetail();

    expect(await screen.findByText("N/D")).toBeInTheDocument();

    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });
});