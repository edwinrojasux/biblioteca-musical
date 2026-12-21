import React, { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header/Header";
import SearchBar from "./components/SearchBar/SearchBar";
import SearchResults from "./components/SearchResults/SearchResults";
import Library from "./components/Library/Library";
import SongDetail from "./components/SongDetail/SongDetail";

import useFetch from "./hooks/useFetch";

import {
  AppContainer,
  MainContent,
  InfoMessage,
  ErrorContainer,
  RetryButton
} from "./styles/AppStyles";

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
      duration: album.intYearReleased || "N/D"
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
    <AppContainer>
      <Header />

      <Routes>
        <Route
          path="/"
          element={
            <MainContent>
              <SearchBar onSearch={handleSearch} />

              {!searchTerm && (
                <InfoMessage>
                  Escribe el nombre de un artista para comenzar.
                </InfoMessage>
              )}

              {loading && <InfoMessage>Cargando...</InfoMessage>}

              {error && (
                <ErrorContainer>
                  <p>
                    Hubo un problema al cargar los datos. Intenta nuevamente.
                  </p>

                  <RetryButton onClick={retry}>
                    Reintentar
                  </RetryButton>
                </ErrorContainer>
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
                  <InfoMessage>
                    No se encontraron resultados para {searchTerm}.
                  </InfoMessage>
                )}

              <Library songs={library} />
            </MainContent>
          }
        />

        <Route
          path="/song/:id"
          element={<SongDetail />}
        />
      </Routes>
    </AppContainer>
  );
}

export default App;