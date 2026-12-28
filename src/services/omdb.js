
const BASE_URL = "https://www.omdbapi.com/";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

const omdbRequest = async (params = {}) => {
  if (!API_KEY) {
    throw new Error("OMDb API key missing. Check your root .env file.");
  }

  const url = new URL(BASE_URL);

  url.searchParams.set("apikey", API_KEY);

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(key, String(value));
    }
  });

  const response = await fetch(url.toString());

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }

  const data = await response.json();

  if (data.Response === "False") {
    throw new Error(data.Error || "Movie not found.");
  }

  return data;
};

// Convert OMDb search results into our app format
const normalizeSearchResult = (item) => {
  const poster =
    item.Poster && item.Poster !== "N/A"
      ? item.Poster
      : null;

  return {
    id: item.imdbID,
    imdbID: item.imdbID,
    title: item.Title,
    name: item.Title,
    year: item.Year,
    release_date: item.Year,
    media_type: item.Type === "series" ? "tv" : "movie",
    poster_path: poster,
    backdrop_path: poster,
    vote_average: 0,
    overview: "",
  };
};

// Search movies and TV series
export const searchTitles = async (
  query,
  type = "all",
  page = 1
) => {
  const data = await omdbRequest({
    s: query,
    type:
      type === "tv"
        ? "series"
        : type === "movie"
          ? "movie"
          : undefined,
    page,
  });

  return {
    results: (data.Search || []).map(normalizeSearchResult),
    totalResults: Number(data.totalResults || 0),
  };
};

// Get full movie or TV details
export const getTitleDetails = async (imdbID) => {
  const data = await omdbRequest({
    i: imdbID,
    plot: "full",
  });

  const poster =
    data.Poster && data.Poster !== "N/A"
      ? data.Poster
      : null;

  let releaseDate = "";

  if (data.Released && data.Released !== "N/A") {
    const parsedDate = new Date(data.Released);

    if (!Number.isNaN(parsedDate.getTime())) {
      releaseDate = [
        parsedDate.getFullYear(),
        String(parsedDate.getMonth() + 1).padStart(2, "0"),
        String(parsedDate.getDate()).padStart(2, "0"),
      ].join("-");
    }
  }

  const genres =
    data.Genre && data.Genre !== "N/A"
      ? data.Genre.split(", ").map((genre) => ({
          id: genre,
          name: genre,
        }))
      : [];

  const actors =
    data.Actors && data.Actors !== "N/A"
      ? data.Actors.split(", ")
      : [];

  const directors =
    data.Director && data.Director !== "N/A"
      ? data.Director.split(", ")
      : [];

  return {
    id: data.imdbID,
    imdbID: data.imdbID,

    title: data.Title,
    name: data.Title,

    media_type: data.Type === "series" ? "tv" : "movie",

    year: data.Year,
    release_date: releaseDate,
    first_air_date: releaseDate,

    poster_path: poster,
    backdrop_path: poster,

    overview: data.Plot === "N/A" ? "" : data.Plot,

    vote_average:
      Number.parseFloat(data.imdbRating) || 0,

    imdbRating: data.imdbRating,
    imdbVotes: data.imdbVotes,
    metascore: data.Metascore,

    runtime:
      Number.parseInt(data.Runtime, 10) || null,

    Rated: data.Rated,
    Released: data.Released,

    genres,

    director: data.Director,
    writer: data.Writer,
    actors: data.Actors,

    credits: {
      cast: actors.map((name, index) => ({
        id: index,
        name,
        character: "",
      })),

      crew: directors.map((name, index) => ({
        id: index,
        name,
        job: "Director",
      })),
    },

    videos: {
      results: [],
    },

    similar: {
      results: [],
    },

    recommendations: {
      results: [],
    },

    ratings: data.Ratings || [],
    country: data.Country,
    language: data.Language,
    awards: data.Awards,
    boxOffice: data.BoxOffice,
    totalSeasons: data.totalSeasons,
  };
};

// OMDb poster URL helper
export const getImageUrl = (poster) => {
  if (!poster || poster === "N/A") {
    return null;
  }

  return poster;
};
