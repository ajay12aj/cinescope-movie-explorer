import { useEffect, useMemo, useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import { useSearchParams } from "react-router-dom";

import {
  clearSearchResults,
  searchMedia,
} from "../features/movies/movieSlice";

import SearchBar from "../components/movies/SearchBar";
import MovieGrid from "../components/movies/MovieGrid";

import Loader from "../components/common/Loader";
import ErrorMessage from "../components/common/ErrorMessage";
import EmptyState from "../components/common/EmptyState";

const Search = () => {
  const dispatch = useDispatch();

  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get("query") || "";

  const [input, setInput] = useState(query);
  const [mediaFilter, setMediaFilter] = useState("all");
  const [sortBy, setSortBy] = useState("popularity");

  const {
    searchResults,
    searchStatus,
    searchError,
  } = useSelector((state) => state.movies);

  useEffect(() => {
    setInput(query);

    if (query.trim()) {
      dispatch(searchMedia(query.trim()));
    } else {
      dispatch(clearSearchResults());
    }
  }, [query, dispatch]);

  const handleSearch = (event) => {
    event.preventDefault();

    const cleanQuery = input.trim();

    if (cleanQuery) {
      setSearchParams({ query: cleanQuery });
    } else {
      setSearchParams({});
    }
  };

  const filteredResults = useMemo(() => {
    let results = [...searchResults];

    if (mediaFilter !== "all") {
      results = results.filter(
        (item) => item.media_type === mediaFilter
      );
    }

    if (sortBy === "rating") {
      results.sort(
        (a, b) => (b.vote_average || 0) - (a.vote_average || 0)
      );
    } else if (sortBy === "newest") {
      const getDate = (item) =>
        item.release_date || item.first_air_date || "";

      results.sort((a, b) =>
        getDate(b).localeCompare(getDate(a))
      );
    } else {
      results.sort(
        (a, b) => (b.popularity || 0) - (a.popularity || 0)
      );
    }

    return results;
  }, [searchResults, mediaFilter, sortBy]);

  return (
    <main className="page-shell container">
      <section className="search-page-header">
        <p className="eyebrow">THE WORLD OF ENTERTAINMENT</p>

        <h1>
          Find your next <span className="gradient-text">favorite.</span>
        </h1>

        <p>
          Search movies and television series from across the world.
        </p>

        <SearchBar
          value={input}
          onChange={setInput}
          onSubmit={handleSearch}
        />
      </section>

      {query ? (
        <>
          <div className="search-results-heading">
            <div>
              <p className="eyebrow">SEARCH RESULTS</p>
              <h2>
                Results for <span>"{query}"</span>
              </h2>
            </div>

            <div className="search-controls">
              <select
                value={mediaFilter}
                onChange={(event) => setMediaFilter(event.target.value)}
                aria-label="Filter by content type"
              >
                <option value="all">All titles</option>
                <option value="movie">Movies</option>
                <option value="tv">TV series</option>
              </select>

              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                aria-label="Sort search results"
              >
                <option value="popularity">Most popular</option>
                <option value="rating">Top rated</option>
                <option value="newest">Newest</option>
              </select>
            </div>
          </div>

          {searchStatus === "loading" && (
            <Loader label="Searching the collection..." />
          )}

          {searchStatus === "failed" && (
            <ErrorMessage
              message={searchError}
              onRetry={() => dispatch(searchMedia(query))}
            />
          )}

          {searchStatus === "succeeded" && (
            <>
              <p className="results-count">
                {filteredResults.length} titles found
              </p>

              <MovieGrid
                items={filteredResults}
                emptyMessage="Try another title or change your filters."
              />
            </>
          )}
        </>
      ) : (
        <EmptyState
          title="What are you in the mood for?"
          description="Enter a movie or series name above to start exploring."
        />
      )}
    </main>
  );
};

export default Search;