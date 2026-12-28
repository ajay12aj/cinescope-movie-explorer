import MovieCard from "./MovieCard";
import EmptyState from "../common/EmptyState";

const MovieGrid = ({ items = [], emptyMessage }) => {
  if (!items.length) {
    return (
      <EmptyState
        title="No titles found"
        description={emptyMessage || "Check back again later."}
      />
    );
  }

  return (
    <div className="movie-grid">
      {items.map((media) => (
        <MovieCard
          key={`${media.media_type || "movie"}-${media.id}`}
          media={media}
        />
      ))}
    </div>
  );
};

export default MovieGrid;