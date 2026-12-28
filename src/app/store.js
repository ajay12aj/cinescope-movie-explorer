import { configureStore } from "@reduxjs/toolkit";

import movieReducer from "../features/movies/movieSlice";
import watchlistReducer from "../features/watchlist/watchlistSlice";

const store = configureStore({
  reducer: {
    movies: movieReducer,
    watchlist: watchlistReducer,
  },
});

// Persist the watchlist outside the Redux reducers.
store.subscribe(() => {
  try {
    const watchlist = store.getState().watchlist.items;

    localStorage.setItem(
      "cinescope-watchlist",
      JSON.stringify(watchlist)
    );
  } catch (error) {
    console.warn("Could not save watchlist:", error);
  }
});

export default store;