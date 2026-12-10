import React, { useState } from "react";
import "./styles.css";

function SearchBar({ onSearch }) {
  const [artist, setArtist] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const cleanArtist = artist.trim();

    if (!cleanArtist) {
      return;
    }

    onSearch(cleanArtist);
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Busca un artista, por ejemplo Coldplay"
        value={artist}
        onChange={(event) => setArtist(event.target.value)}
      />

      <button type="submit">
        Buscar
      </button>
    </form>
  );
}

export default SearchBar;