
import { useSelector } from "react-redux";
import { Bookmark, Clapperboard } from "lucide-react";

import MovieGrid from "../Components/movies/MovieGrid";
import EmptyState from "../Components/common/EmptyState";

const Watchlist = () => {
  const items = useSelector((state) => state.watchlist.items);

  const movies = items.filter(
    (item) => item.media_type === "movie"
  );

  const series = items.filter(
    (item) => item.media_type === "tv"
  );

  return (
    <main className="container page-shell">
      <section className="page-heading">
        <p className="eyebrow">
          <Bookmark size={14} /> YOUR PERSONAL COLLECTION
        </p>

        <h1>My Watchlist</h1>

        <p>
          Keep track of the stories you want to watch next.
        </p>

        <div className="watchlist-stats">
          <div>
            <strong>{items.length}</strong>
            <span>Total saved</span>
          </div>

          <div>
            <strong>{movies.length}</strong>
            <span>Movies</span>
          </div>

          <div>
            <strong>{series.length}</strong>
            <span>Series</span>
          </div>
        </div>
      </section>

      {items.length === 0 ? (
        <EmptyState
          title="Your watchlist is empty"
          description="Discover movies and series, then use the bookmark button to save them here."
        />
      ) : (
        <>
          {movies.length > 0 && (
            <section className="content-section">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">YOUR SAVED MOVIES</p>
                  <h2>Movies</h2>
                </div>
              </div>

              <MovieGrid items={movies} />
            </section>
          )}

          {series.length > 0 && (
            <section className="content-section">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">YOUR SAVED SERIES</p>
                  <h2>TV Shows</h2>
                </div>
              </div>

              <MovieGrid items={series} />
            </section>
          )}
        </>
      )}

      <div className="watchlist-note">
        <Clapperboard size={18} />
        Your watchlist is saved on this browser.
      </div>
    </main>
  );
};

export default Watchlist;
