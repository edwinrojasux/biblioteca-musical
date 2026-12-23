import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchSongs } from "../../redux/slices/searchSlice";
import { LoadingMessage } from "../../styles/AppStyles";

import {
  SearchForm,
  SearchInput,
  SearchButton
} from "./styles";

function SearchBar() {
  const [artist, setArtist] = useState("");
  const dispatch = useDispatch();
  const loading = useSelector((state) => state.search.loading);

  const handleSubmit = (event) => {
    event.preventDefault();

    const cleanArtist = artist.trim();

    if (!cleanArtist) {
      return;
    }

    dispatch(fetchSongs(cleanArtist));
  };

  return (
    <>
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

      {loading && (
        <LoadingMessage role="status">
          Cargando...
        </LoadingMessage>
      )}
    </>
  );
}

export default SearchBar;