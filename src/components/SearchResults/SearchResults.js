import React from "react";
import { useDispatch } from "react-redux";
import { addSong } from "../../redux/libraryActions";
import Song from "../Song/Song";

import {
  ResultsSection,
  ResultsTitle,
  ResultsGrid,
  ResultItem,
  DetailLink
} from "./styles";

function SearchResults({ songs }) {
  const dispatch = useDispatch();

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