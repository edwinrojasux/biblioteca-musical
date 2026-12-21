import React from "react";
import { useParams } from "react-router-dom";
import useFetch from "../../hooks/useFetch";

import {
  DetailMain,
  BackLink,
  DetailCard,
  AlbumImage,
  DetailTitle,
  DetailText,
  Description,
  RetryButton
} from "./styles";

function SongDetail() {
  const { id } = useParams();

  const detailUrl =
    `https://www.theaudiodb.com/api/v1/json/123/album.php?m=${id}`;

  const { data, loading, error, retry } = useFetch(detailUrl);

  if (loading) {
    return (
      <DetailMain>
        <p>Cargando...</p>
      </DetailMain>
    );
  }

  if (error) {
    return (
      <DetailMain>
        <p>
          Hubo un problema al cargar los datos. Intenta nuevamente.
        </p>

        <RetryButton onClick={retry}>
          Reintentar
        </RetryButton>

        <BackLink to="/">
          Volver al inicio
        </BackLink>
      </DetailMain>
    );
  }

  const album = data?.album?.[0];

  if (!album) {
    return (
      <DetailMain>
        <p>No se encontró información del álbum.</p>

        <BackLink to="/">
          Volver al inicio
        </BackLink>
      </DetailMain>
    );
  }

  return (
    <DetailMain>
      <BackLink to="/">
        ← Volver a resultados
      </BackLink>

      <DetailCard>
        {album.strAlbumThumb && (
          <AlbumImage
            src={album.strAlbumThumb}
            alt={album.strAlbum}
          />
        )}

        <div>
          <DetailTitle>
            {album.strAlbum}
          </DetailTitle>

          <DetailText>
            <strong>Artista:</strong> {album.strArtist}
          </DetailText>

          <DetailText>
            <strong>Álbum:</strong> {album.strAlbum}
          </DetailText>

          <DetailText>
            <strong>Año:</strong>{" "}
            {album.intYearReleased || "N/D"}
          </DetailText>

          {album.strDescriptionEN && (
            <Description>
              {album.strDescriptionEN}
            </Description>
          )}
        </div>
      </DetailCard>
    </DetailMain>
  );
}

export default SongDetail;