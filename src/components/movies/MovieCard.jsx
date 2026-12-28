import { useDispatch, useSelector } from "react-redux";

import {
  Bookmark,
  BookmarkCheck,
  Film,
  Star,
} from "lucide-react";

import { Link } from "react-router-dom";

import { toggleWatchlist } from "../../features/watchlist/watchlistSlice";

import { getImageUrl } from "../../services/tmdb";

import {
  formatRating,
  getMediaTitle,
  getMediaType,
  getMediaYear,
} from "../../utils/constants";

const MovieCard = ({ media }) => {
  const dispatch = useDispatch();

  const watchlistItems = useSelector(
    (state) => state.watchlist.items
  );

  if (!media) return null;

  const mediaType = getMediaType(media);
  const title = getMediaTitle(media);

  const isSaved = watchlistItems.some(
    (item) =>
      item.id === media.id && item.media_type === mediaType
  );

  const poster = getImageUrl(media.poster_path, "w500");

  const handleWatchlist = (event) => {
    event.preventDefault();
    event.stopPropagation();

    dispatch(
      toggleWatchlist({
        ...media,
        media_type: mediaType,
      })
    );
  };

  return (
    <article className="movie-card">
      <div className="movie-card-poster">
        <Link
          to={`/${mediaType}/${media.id}`}
          className="movie-card-image-link"
        >
          {poster ? (
            <img
              src={poster}
              alt={title}
              loading="lazy"
              className="movie-poster-image"
            />
          ) : (
            <div className="poster-placeholder">
              <Film size={42} />
              <span>No poster available</span>
            </div>
          )}
        </Link>

        <span className="media-badge">
          {mediaType === "tv" ? "SERIES" : "MOVIE"}
        </span>

        <button
          type="button"
          className={`watchlist-button ${isSaved ? "saved" : ""}`}
          onClick={handleWatchlist}
          aria-label={
            isSaved ? "Remove from watchlist" : "Add to watchlist"
          }
          aria-pressed={isSaved}
          title={isSaved ? "Remove from watchlist" : "Add to watchlist"}
        >
          {isSaved ? (
            <BookmarkCheck size={19} />
          ) : (
            <Bookmark size={19} />
          )}
        </button>
      </div>

      <div className="movie-card-info">
        <Link
          to={`/${mediaType}/${media.id}`}
          className="movie-card-title"
          title={title}
        >
          {title}
        </Link>

        <div className="movie-card-meta">
          <span>{getMediaYear(media)}</span>

          <span className="rating">
            <Star size={14} fill="currentColor" />
            {formatRating(media.vote_average)}
          </span>
        </div>
      </div>
    </article>
  );
};

export default MovieCard;