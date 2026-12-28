import { Clapperboard, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Link to="/" className="brand">
            <span className="brand-icon">
              <Clapperboard size={22} />
            </span>

            <span>
              CINE<span className="brand-highlight">SCOPE</span>
            </span>
          </Link>

          <p>
            Discover stories worth watching. Explore movies and
            series from around the world.
          </p>
        </div>

        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/search">Discover</Link>
          <Link to="/watchlist">Watchlist</Link>

          <a
            href="https://www.themoviedb.org/"
            target="_blank"
            rel="noreferrer"
          >
            TMDB <ExternalLink size={13} />
          </a>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} CineScope. Built for movie lovers.</p>

          <p>
            This product uses the TMDB API but is not endorsed or
            certified by TMDB.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;