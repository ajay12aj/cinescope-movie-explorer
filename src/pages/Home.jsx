import { useEffect } from "react";

import { useDispatch, useSelector } from "react-redux";

import { Link } from "react-router-dom";

import {
  ArrowRight,
  Clapperboard,
  Play,
  Star,
} from "lucide-react";

import {
  fetchHomeData,
} from "../features/movies/movieSlice";

import {
  getImageUrl,
} from "../services/tmdb";

import {
  formatRating,
  getMediaTitle,
  getMediaYear,
} from "../utils/constants";

import Loader from "../components/common/Loader";
import ErrorMessage from "../components/common/ErrorMessage";
import MovieSection from "../components/movies/MovieSection";

const Home = () => {
  const dispatch = useDispatch();

  const {
    trending,
    popularMovies,
    popularTV,
    homeStatus,
    homeError,
  } = useSelector((state) => state.movies);

  useEffect(() => {
    if (homeStatus === "idle") {
      dispatch(fetchHomeData());
    }
  }, [dispatch, homeStatus]);

  const hero =
    trending.find((item) => item.backdrop_path) ||
    popularMovies.find((item) => item.backdrop_path);

  const heroType = hero?.media_type || "movie";

  const retry = () => {
    dispatch(fetchHomeData());
  };

  if (
    homeStatus === "loading" &&
    !trending.length &&
    !popularMovies.length
  ) {
    return <Loader label="Discovering something extraordinary..." />;
  }

  if (
    homeStatus === "failed" &&
    !trending.length &&
    !popularMovies.length
  ) {
    return (
      <main className="page-shell container">
        <ErrorMessage message={homeError} onRetry={retry} />
      </main>
    );
  }

  return (
    <main className="page-shell">
      {hero && (
        <section
          className="hero"
          style={{
            backgroundImage: hero.backdrop_path
              ? `linear-gradient(90deg, rgba(9, 11, 17, 0.98) 0%, rgba(9, 11, 17, 0.77) 48%, rgba(9, 11, 17, 0.12) 100%), linear-gradient(0deg, #090b11 0%, transparent 45%), url("${getImageUrl(
                  hero.backdrop_path,
                  "original"
                )}")`
              : undefined,
          }}
        >
          <div className="container hero-content">
            <div className="hero-copy">
              <div className="hero-kicker">
                <span className="hero-kicker-dot" />
                YOUR NEXT FAVORITE STORY STARTS HERE
              </div>

              <p className="eyebrow">FEATURED DISCOVERY</p>

              <h1>{getMediaTitle(hero)}</h1>

              <div className="hero-meta">
                <span className="rating">
                  <Star size={16} fill="currentColor" />
                  {formatRating(hero.vote_average)}
                </span>

                <span>{getMediaYear(hero)}</span>

                <span className="hero-type">
                  {heroType === "tv" ? "TV SERIES" : "MOVIE"}
                </span>
              </div>

              <p className="hero-overview">
                {hero.overview ||
                  "Discover stories, characters and worlds worth exploring."}
              </p>

              <div className="hero-actions">
                <Link
                  to={`/${heroType === "tv" ? "tv" : "movie"}/${hero.id}`}
                  className="button button-primary"
                >
                  <Play size={17} fill="currentColor" />
                  Explore title
                </Link>

                <Link to="/search" className="button button-outline">
                  Discover more
                  <ArrowRight size={17} />
                </Link>
              </div>
            </div>

            <div className="hero-floating-mark">
              <Clapperboard size={25} />
              <span>CINEMA, CURATED.</span>
            </div>
          </div>
        </section>
      )}

      <div className="container home-content">
        {homeError && (
          <div className="inline-error">
            <p>{homeError}</p>
            <button onClick={retry}>Retry</button>
          </div>
        )}

        <MovieSection
          title="Trending this week"
          subtitle="THE INTERNET IS WATCHING"
          items={trending}
        />

        <MovieSection
          title="Popular movies"
          subtitle="BIG SCREEN FAVORITES"
          items={popularMovies}
        />

        <MovieSection
          title="Popular series"
          subtitle="YOUR NEXT BINGE"
          items={popularTV}
        />
      </div>
    </main>
  );
};

export default Home;