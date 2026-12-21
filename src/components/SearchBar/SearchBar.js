import React, { useState } from "react";
import {
  SearchForm,
  SearchInput,
  SearchButton
} from "./styles";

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
    <SearchForm onSubmit={handleSubmit}>
      <SearchInput
        type="text"
        placeholder="Busca un artista, por ejemplo Coldplay"
        value={artist}
        onChange={(event) => setArtist(event.target.value)}
      />

      <SearchButton type="submit">
        Buscar
      </SearchButton>
    </SearchForm>
  );
}

export default SearchBar;