import React from "react";
import { Link, useParams } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import "./styles.css";

function SongDetail() {
  const { id } = useParams();

  const detailUrl = `https://www.theaudiodb.com/api/v1/json/123/album.php?m=${id}`;

  const { data, loading, error, retry } = useFetch(detailUrl);

  if (loading) {
    return (
      <main className="song-detail">
        <p>Cargando...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="song-detail">
        <p>Hubo un problema al cargar los datos. Intenta nuevamente.</p>

        <button onClick={retry}>
          Reintentar
        </button>

        <Link to="/">Volver al inicio</Link>
      </main>
    );
  }

  const album = data?.album?.[0];

  if (!album) {
    return (
      <main className="song-detail">
        <p>No se encontró información del álbum.</p>
        <Link to="/">Volver al inicio</Link>
      </main>
    );
  }

  return (
    <main className="song-detail">
      <Link to="/" className="back-link">
        ← Volver a resultados
      </Link>

      <div className="song-detail-card">
        {album.strAlbumThumb && (
          <img
            src={album.strAlbumThumb}
            alt={album.strAlbum}
          />
        )}

        <div>
          <h1>{album.strAlbum}</h1>

          <p>
            <strong>Artista:</strong> {album.strArtist}
          </p>

          <p>
            <strong>Álbum:</strong> {album.strAlbum}
          </p>

          <p>
            <strong>Año:</strong> {album.intYearReleased || "N/D"}
          </p>

          {album.strDescriptionEN && (
            <p className="description">
              {album.strDescriptionEN}
            </p>
          )}
        </div>
      </div>
    </main>
  );
}

export default SongDetail;