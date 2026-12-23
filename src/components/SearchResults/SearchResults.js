import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addSong } from "../../redux/slices/librarySlice";
import Song from "../Song/Song";

import {
  ResultsSection,
  ResultsTitle,
  ResultsGrid,
  ResultItem,
  DetailLink
} from "./styles";

function SearchResults() {
  const dispatch = useDispatch();
  const songs = useSelector((state) => state.search.results);

  return (
    <ResultsSection>
      <ResultsTitle>Resultados de búsqueda</ResultsTitle>

      <ResultsGrid>
        {songs.map((song) => (
          <ResultItem key={song.id}>
            <Song
              title={song.title}
              artist={song.artist}
              album={song.album}
              duration={song.duration}
              onAdd={() => dispatch(addSong(song))}
            />

            <DetailLink to={`/song/${song.id}`}>
              Ver detalles
            </DetailLink>
          </ResultItem>
        ))}
      </ResultsGrid>
    </ResultsSection>
  );
}

export default SearchResults;