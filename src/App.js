import React, { useEffect, useState } from "react";
import "./App.css";

import Header from "./components/Header/Header";
import SearchBar from "./components/SearchBar/SearchBar";
import SearchResults from "./components/SearchResults/SearchResults";
import Library from "./components/Library/Library";
import SongDetail from "./components/SongDetail/SongDetail";

import useFetch from "./hooks/useFetch";
import { Routes, Route } from "react-router-dom";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [library, setLibrary] = useState([]);

  const searchUrl = searchTerm
    ? `https://www.theaudiodb.com/api/v1/json/123/searchalbum.php?s=${encodeURIComponent(
        searchTerm
      )}`
    : null;

  const { data, loading, error, retry } = useFetch(searchUrl);

  const searchResults =
    data?.album?.map((album) => ({
      id: album.idAlbum,
      title: album.strAlbum || "Sin título",
      artist: album.strArtist || searchTerm,
      album: album.strAlbum || "Sin información",
      duration: album.intYearReleased || "N/D",
    })) || [];

  const handleSearch = (artist) => {
    setSearchTerm(artist);
  };

  const addToLibrary = (song) => {
    setLibrary((prevLibrary) => {
      const songExists = prevLibrary.some(
        (librarySong) => librarySong.id === song.id
      );

      if (songExists) {
        return prevLibrary;
      }

      return [...prevLibrary, song];
    });
  };

  useEffect(() => {
    console.log(
      `La biblioteca se actualizó. Canciones guardadas: ${library.length}`
    );
  }, [library]);

  return (
    <div className="app">
      <Header />

      <Routes>
        <Route
          path="/"
          element={
            <main>
              <SearchBar onSearch={handleSearch} />

              {!searchTerm && (
                <p>Escribe el nombre de un artista para comenzar.</p>
              )}

              {loading && <p>Cargando...</p>}

              {error && (
                <div>
                  <p>
                    Hubo un problema al cargar los datos. Intenta nuevamente.
                  </p>

                  <button onClick={retry}>Reintentar</button>
                </div>
              )}

              {!loading &&
                !error &&
                searchTerm &&
                searchResults.length > 0 && (
                  <SearchResults
                    songs={searchResults}
                    onAdd={addToLibrary}
                  />
                )}

              {!loading &&
                !error &&
                searchTerm &&
                data &&
                searchResults.length === 0 && (
                  <p>No se encontraron resultados para {searchTerm}.</p>
                )}

              <Library songs={library} />
            </main>
          }
        />

        <Route
          path="/song/:id"
          element={<SongDetail />}
        />
      </Routes>
    </div>
  );
}

export default App;