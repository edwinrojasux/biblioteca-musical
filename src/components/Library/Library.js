import React from "react";
import Song from "../Song/Song";

import {
  LibrarySection,
  LibraryTitle,
  LibraryGrid,
  EmptyLibrary
} from "./styles";

function Library({ songs }) {
  return (
    <LibrarySection>
      <LibraryTitle>Mi biblioteca</LibraryTitle>

      {songs.length === 0 ? (
        <EmptyLibrary>
          Aún no has agregado canciones a tu biblioteca.
        </EmptyLibrary>
      ) : (
        <LibraryGrid>
          {songs.map((song) => (
            <Song
              key={song.id}
              title={song.title}
              artist={song.artist}
              album={song.album}
              duration={song.duration}
            />
          ))}
        </LibraryGrid>
      )}
    </LibrarySection>
  );
}

export default Library;