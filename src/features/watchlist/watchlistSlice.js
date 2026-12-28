
import { createSlice } from "@reduxjs/toolkit";

const STORAGE_KEY = "cinescope-watchlist";

const loadWatchlist = () => {
  try {
    const savedItems = localStorage.getItem(STORAGE_KEY);

    if (!savedItems) return [];

    const parsedItems = JSON.parse(savedItems);

    return Array.isArray(parsedItems) ? parsedItems : [];
  } catch (error) {
    console.error("Watchlist loading error:", error);
    return [];
  }
};

const watchlistSlice = createSlice({
  name: "watchlist",

  initialState: {
    items: loadWatchlist(),
  },

  reducers: {
    toggleWatchlist: (state, action) => {
      const media = action.payload;

      if (!media?.id) return;

      const mediaType =
        media.media_type ||
        (media.first_air_date || media.name ? "tv" : "movie");

      const existingIndex = state.items.findIndex(
        (item) =>
          item.id === media.id &&
          item.media_type === mediaType
      );

      if (existingIndex !== -1) {
        state.items.splice(existingIndex, 1);
      } else {
        state.items.push({
          ...media,
          media_type: mediaType,
        });
      }
    },

    removeFromWatchlist: (state, action) => {
      const { id, media_type } = action.payload;

      state.items = state.items.filter(
        (item) =>
          !(item.id === id && item.media_type === media_type)
      );
    },

    clearWatchlist: (state) => {
      state.items = [];
    },
  },
});

export const {
  toggleWatchlist,
  removeFromWatchlist,
  clearWatchlist,
} = watchlistSlice.actions;

export default watchlistSlice.reducer;
