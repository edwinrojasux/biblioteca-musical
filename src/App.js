import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import Header from "./components/Header/Header";
import SearchBar from "./components/SearchBar/SearchBar";
import SearchResults from "./components/SearchResults/SearchResults";
import Library from "./components/Library/Library";
import SongDetail from "./components/SongDetail/SongDetail";

import { fetchSongs } from "./redux/slices/searchSlice";

import {
  AppContainer,
  MainContent,
  InfoMessage,
  ErrorContainer,
  RetryButton
} from "./styles/AppStyles";

function App() {
  const dispatch = useDispatch();

  const { results, searchTerm, loading, error } = useSelector(
    (state) => state.search
  );

  const libraryCount = useSelector(
    (state) => state.library.length
  );

  useEffect(() => {
    console.log(
      `La biblioteca se actualizó. Canciones guardadas: ${libraryCount}`
    );
  }, [libraryCount]);

  return (
    <AppContainer>
      <Header />

      <Routes>
        <Route
          path="/"
          element={
            <MainContent>
              <SearchBar />

              {!searchTerm && (
                <InfoMessage>
                  Escribe el nombre de un artista para comenzar.
                </InfoMessage>
              )}

              {error && (
                <ErrorContainer>
                  <p>
                    Hubo un problema al cargar los datos. Intenta nuevamente.
                  </p>

                  <RetryButton
                    onClick={() => dispatch(fetchSongs(searchTerm))}
                  >
                    Reintentar
                  </RetryButton>
                </ErrorContainer>
              )}

              {!loading && !error && results.length > 0 && (
                <SearchResults />
              )}

              {!loading &&
                !error &&
                searchTerm &&
                results.length === 0 && (
                  <InfoMessage>
                    No se encontraron resultados para {searchTerm}.
                  </InfoMessage>
                )}

              <Library />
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