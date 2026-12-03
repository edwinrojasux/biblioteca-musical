import React from "react";
import "./styles.css";

function Song({ title, artist, album, duration, onAdd }) {
  return (
    <div className="song">
      <h2>{title}</h2>
      <p><strong>Artista:</strong> {artist}</p>
      <p><strong>Álbum:</strong> {album}</p>
      <p><strong>Duración:</strong> {duration}</p>

      {onAdd && (
        <button onClick={onAdd}>
          Agregar a mi biblioteca
        </button>
      )}
    </div>
  );
}

export default Song;