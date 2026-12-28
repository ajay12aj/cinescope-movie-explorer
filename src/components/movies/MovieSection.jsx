import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import MovieGrid from "./MovieGrid";

const MovieSection = ({
  title,
  subtitle,
  items = [],
  showExplore = true,
}) => {
  return (
    <section className="content-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">{subtitle || "HANDPICKED FOR YOU"}</p>
          <h2>{title}</h2>
        </div>

        {showExplore && (
          <Link to="/search" className="text-link">
            Explore all <ArrowRight size={16} />
          </Link>
        )}
      </div>

      <MovieGrid items={items} />
    </section>
  );
};

export default MovieSection;