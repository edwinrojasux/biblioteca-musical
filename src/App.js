import React, { useEffect, useState } from "react";
import "./App.css";

import Header from "./components/Header/Header";
import SearchResults from "./components/SearchResults/SearchResults";
import Library from "./components/Library/Library";

function App() {
  const [searchResults] = useState([
    {
      id: 1,
      title: "Luz de Medianoche",
      artist: "Aurora Norte",
      album: "Horizontes",
      duration: "3:42"
    },
    {
      id: 2,
      title: "Ciudad de Cristal",
      artist: "Neón Azul",
      album: "Noches Eléctricas",
      duration: "4:15"
    },
    {
      id: 3,
      title: "Último Viaje",
      artist: "Ruta Solar",
      album: "Kilómetros",
      duration: "3:58"
    }
  ]);

  const [library, setLibrary] = useState([]);

  const addToLibrary = (song) => {
    const songExists = library.some(
      (librarySong) => librarySong.id === song.id
    );

    if (!songExists) {
      setLibrary([...library, song]);
    }
  };

  useEffect(() => {
    console.log(
      `La biblioteca se actualizó. Canciones guardadas: ${library.length}`
    );
  }, [library]);

  return (
    <div className="app">
      <Header />

      <main>
        <SearchResults
          songs={searchResults}
          onAdd={addToLibrary}
        />

        <Library songs={library} />
      </main>
    </div>
  );
}

export default App;