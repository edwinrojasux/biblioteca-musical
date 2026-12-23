import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchSongs = createAsyncThunk(
  "search/fetchSongs",
  async (artist) => {
    const { data } = await axios.get(
      "https://www.theaudiodb.com/api/v1/json/123/searchalbum.php",
      {
        params: { s: artist }
      }
    );

    return (data?.album || []).map((album) => ({
      id: album.idAlbum,
      title: album.strAlbum || "Sin título",
      artist: album.strArtist || artist,
      album: album.strAlbum || "Sin información",
      duration: album.intYearReleased || "N/D"
    }));
  }
);

const initialState = {
  results: [],
  searchTerm: "",
  loading: false,
  error: null,
  requestId: null
};

const searchSlice = createSlice({
  name: "search",
  initialState,
  reducers: {
    resetResults: () => initialState
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSongs.pending, (state, action) => {
        state.loading = true;
        state.error = null;
        state.results = [];
        state.searchTerm = action.meta.arg;
        state.requestId = action.meta.requestId;
      })
      .addCase(fetchSongs.fulfilled, (state, action) => {
        if (state.requestId !== action.meta.requestId) return;

        state.results = action.payload;
        state.loading = false;
        state.requestId = null;
      })
      .addCase(fetchSongs.rejected, (state, action) => {
        if (state.requestId !== action.meta.requestId) return;

        state.loading = false;
        state.error = action.error.message || "Error en la búsqueda";
        state.requestId = null;
      });
  }
});

export const { resetResults } = searchSlice.actions;

export default searchSlice.reducer;