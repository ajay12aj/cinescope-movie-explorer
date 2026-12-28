
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import {
  searchTitles,
  getTitleDetails,
} from "../../services/omdb";

// Homepage data using OMDb searches
export const fetchHomeData = createAsyncThunk(
  "movies/fetchHomeData",
  async (_, { rejectWithValue }) => {
    try {
      const [featuredMovies, moreMovies, featuredSeries] =
        await Promise.all([
          searchTitles("Avengers", "movie"),
          searchTitles("Batman", "movie"),
          searchTitles("Breaking Bad", "tv"),
        ]);

      return {
        trending: featuredMovies.results,
        popularMovies: moreMovies.results,
        popularTV: featuredSeries.results,
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Search movies and series
export const searchMedia = createAsyncThunk(
  "movies/searchMedia",
  async (query, { rejectWithValue }) => {
    try {
      const response = await searchTitles(query, "all");

      return response.results;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Movie and TV details
export const fetchMediaDetails = createAsyncThunk(
  "movies/fetchMediaDetails",
  async ({ id, mediaType }, { rejectWithValue }) => {
    try {
      const details = await getTitleDetails(id);

      if (details.media_type !== mediaType) {
        throw new Error("Requested content type does not match.");
      }

      return details;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  trending: [],
  popularMovies: [],
  popularTV: [],

  searchResults: [],
  details: null,

  homeStatus: "idle",
  searchStatus: "idle",
  detailsStatus: "idle",

  homeError: null,
  searchError: null,
  detailsError: null,
};

const movieSlice = createSlice({
  name: "movies",

  initialState,

  reducers: {
    clearSearchResults: (state) => {
      state.searchResults = [];
      state.searchStatus = "idle";
      state.searchError = null;
    },

    clearDetails: (state) => {
      state.details = null;
      state.detailsStatus = "idle";
      state.detailsError = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // Homepage
      .addCase(fetchHomeData.pending, (state) => {
        state.homeStatus = "loading";
        state.homeError = null;
      })

      .addCase(fetchHomeData.fulfilled, (state, action) => {
        state.homeStatus = "succeeded";

        state.trending = action.payload.trending;
        state.popularMovies = action.payload.popularMovies;
        state.popularTV = action.payload.popularTV;
      })

      .addCase(fetchHomeData.rejected, (state, action) => {
        state.homeStatus = "failed";
        state.homeError =
          action.payload || "Unable to load homepage.";
      })

      // Search
      .addCase(searchMedia.pending, (state) => {
        state.searchStatus = "loading";
        state.searchError = null;
      })

      .addCase(searchMedia.fulfilled, (state, action) => {
        state.searchStatus = "succeeded";
        state.searchResults = action.payload;
      })

      .addCase(searchMedia.rejected, (state, action) => {
        state.searchStatus = "failed";
        state.searchError =
          action.payload || "Search failed.";
      })

      // Details
      .addCase(fetchMediaDetails.pending, (state) => {
        state.detailsStatus = "loading";
        state.details = null;
        state.detailsError = null;
      })

      .addCase(fetchMediaDetails.fulfilled, (state, action) => {
        state.detailsStatus = "succeeded";
        state.details = action.payload;
      })

      .addCase(fetchMediaDetails.rejected, (state, action) => {
        state.detailsStatus = "failed";
        state.detailsError =
          action.payload || "Unable to load details.";
      });
  },
});

export const {
  clearSearchResults,
  clearDetails,
} = movieSlice.actions;

export default movieSlice.reducer;
