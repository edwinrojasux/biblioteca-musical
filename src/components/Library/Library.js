import React from "react";
import Song from "../Song/Song";
import "./styles.css";

function Library({ songs }) {
  return (
    <section className="library">
      <h2>Mi biblioteca</h2>

      {songs.length === 0 ? (
        <p className="empty-library">
          Aún no has agregado canciones a tu biblioteca.
        </p>
      ) : (
        <div className="library-list">
          {songs.map((song) => (
            <Song
              key={song.id}
              title={song.title}
              artist={song.artist}
              album={song.album}
              duration={song.duration}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default Library;