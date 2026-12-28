import { useEffect } from "react";

import { useDispatch, useSelector } from "react-redux";

import { Link, useParams } from "react-router-dom";

import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  CalendarDays,
  Clock3,
  Play,
  Star,
} from "lucide-react";

import {
  fetchMediaDetails,
} from "../features/movies/movieSlice";

import {
  toggleWatchlist,
} from "../features/watchlist/watchlistSlice";

import {
  getImageUrl,
} from "../services/tmdb";

import {
  formatDate,
  formatRating,
  formatRuntime,
} from "../utils/constants";

import Loader from "../components/common/Loader";
import ErrorMessage from "../components/common/ErrorMessage";
import MovieSection from "../components/movies/MovieSection";

const MovieDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const {
    details,
    detailsStatus,
    detailsError,
  } = useSelector((state) => state.movies);

  const watchlistItems = useSelector(
    (state) => state.watchlist.items
  );

  useEffect(() => {
    dispatch(
      fetchMediaDetails({
        id,
        mediaType: "movie",
      })
    );
  }, [dispatch, id]);

  if (detailsStatus === "loading") {
    return <Loader label="Loading movie details..." />;
  }

  if (detailsStatus === "failed") {
    return (
      <main className="container page-shell">
        <ErrorMessage
          message={detailsError}
          onRetry={() =>
            dispatch(fetchMediaDetails({ id, mediaType: "movie" }))
          }
        />
      </main>
    );
  }

  if (
    !details ||
    String(details.id) !== id ||
    details.media_type !== "movie"
  ) {
    return <Loader label="Preparing movie details..." />;
  }

  const isSaved = watchlistItems.some(
    (item) => item.id === details.id && item.media_type === "movie"
  );

  const trailer = details.videos?.results?.find(
    (video) =>
      video.site === "YouTube" &&
      video.type === "Trailer" &&
      video.official
  ) || details.videos?.results?.find(
    (video) => video.site === "YouTube" && video.type === "Trailer"
  );

  const director = details.credits?.crew?.find(
    (person) => person.job === "Director"
  );

  const cast = details.credits?.cast?.slice(0, 6) || [];

  const recommendations = (
    details.recommendations?.results?.length
      ? details.recommendations.results
      : details.similar?.results || []
  ).map((item) => ({
    ...item,
    media_type: "movie",
  }));

  const handleWatchlist = () => {
    dispatch(
      toggleWatchlist({
        ...details,
        media_type: "movie",
      })
    );
  };

  return (
    <main className="page-shell detail-page">
      <div
        className="detail-backdrop"
        style={{
          backgroundImage: details.backdrop_path
            ? `linear-gradient(90deg, rgba(9,11,17,.98), rgba(9,11,17,.78), rgba(9,11,17,.35)), url("${getImageUrl(
                details.backdrop_path,
                "original"
              )}")`
            : undefined,
        }}
      />

      <div className="container detail-content">
        <Link to="/" className="back-link">
          <ArrowLeft size={17} /> Back to home
        </Link>

        <div className="detail-main">
          <div className="detail-poster">
            {details.poster_path ? (
              <img
                src={getImageUrl(details.poster_path, "w500")}
                alt={details.title}
              />
            ) : (
              <div className="poster-placeholder">No poster</div>
            )}
          </div>

          <div className="detail-info">
            <p className="eyebrow">MOVIE DETAILS</p>

            <h1>{details.title}</h1>

            {details.tagline && (
              <p className="detail-tagline">"{details.tagline}"</p>
            )}

            <div className="detail-meta">
              <span className="rating">
                <Star size={16} fill="currentColor" />
                {formatRating(details.vote_average)}
              </span>

              <span>
                <CalendarDays size={15} />
                {formatDate(details.release_date)}
              </span>

              <span>
                <Clock3 size={15} />
                {formatRuntime(details.runtime)}
              </span>
            </div>

            <div className="genre-list">
              {details.genres?.map((genre) => (
                <span key={genre.id}>{genre.name}</span>
              ))}
            </div>

            <div className="detail-overview">
              <h2>Overview</h2>
              <p>
                {details.overview || "No overview available."}
              </p>
            </div>

            <div className="detail-actions">
              <button
                className="button button-primary"
                onClick={handleWatchlist}
              >
                {isSaved ? (
                  <BookmarkCheck size={18} />
                ) : (
                  <Bookmark size={18} />
                )}

                {isSaved ? "In watchlist" : "Add to watchlist"}
              </button>

              {trailer && (
                <a
                  className="button button-outline"
                  href={`https://www.youtube.com/watch?v=${trailer.key}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Play size={17} fill="currentColor" />
                  Watch trailer
                </a>
              )}
            </div>

            {director && (
              <div className="detail-director">
                <span>DIRECTED BY</span>
                <strong>{director.name}</strong>
              </div>
            )}
          </div>
        </div>

        {cast.length > 0 && (
          <section className="cast-section">
            <div className="section-heading">
              <div>
                <p className="eyebrow">THE PEOPLE BEHIND THE STORY</p>
                <h2>Top cast</h2>
              </div>
            </div>

            <div className="cast-grid">
              {cast.map((person) => (
                <div className="cast-card" key={person.id}>
                  <div className="cast-avatar">
                    {person.profile_path ? (
                      <img
                        src={getImageUrl(person.profile_path, "w185")}
                        alt={person.name}
                        loading="lazy"
                      />
                    ) : (
                      <span>{person.name?.charAt(0) || "?"}</span>
                    )}
                  </div>

                  <div>
                    <strong>{person.name}</strong>
                    <span>{person.character || "Cast"}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {recommendations.length > 0 && (
          <MovieSection
            title="You might also like"
            subtitle="MORE STORIES TO EXPLORE"
            items={recommendations.slice(0, 10)}
            showExplore={false}
          />
        )}
      </div>
    </main>
  );
};

export default MovieDetails;