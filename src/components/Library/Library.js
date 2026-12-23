import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeSong } from "../../redux/slices/librarySlice";
import Song from "../Song/Song";

import {
  LibrarySection,
  LibraryTitle,
  LibraryGrid,
  EmptyLibrary
} from "./styles";

function Library() {
  const songs = useSelector((state) => state.library);
  const dispatch = useDispatch();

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
              onRemove={() => dispatch(removeSong(song.id))}
            />
          ))}
        </LibraryGrid>
      )}
    </LibrarySection>
  );
}

export default Library;