import React from "react";
import {
  SongCard,
  SongTitle,
  SongText,
  AddButton
} from "./styles";

function Song({ title, artist, album, duration, onAdd, onRemove }) {
  return (
    <SongCard $isSearchResult={Boolean(onAdd)}>
      <SongTitle>{title}</SongTitle>

      <SongText>
        <strong>Artista:</strong> {artist}
      </SongText>

      <SongText>
        <strong>Álbum:</strong> {album}
      </SongText>

      <SongText>
        <strong>Año:</strong> {duration}
      </SongText>

      {onAdd && (
        <AddButton onClick={onAdd}>
          Agregar a mi biblioteca
        </AddButton>
      )}

      {onRemove && (
        <AddButton onClick={onRemove}>
          Eliminar
        </AddButton>
      )}
    </SongCard>
  );
}

export default Song;