import { Link } from "react-router-dom";

import { ArrowLeft, Clapperboard } from "lucide-react";

const NotFound = () => {
  return (
    <main className="container page-shell not-found">
      <Clapperboard size={54} />

      <p className="eyebrow">404 — SCENE NOT FOUND</p>

      <h1>
        Looks like this
        <span className="gradient-text"> scene is missing.</span>
      </h1>

      <p>
        The page you're looking for does not exist or may have been moved.
      </p>

      <Link to="/" className="button button-primary">
        <ArrowLeft size={17} />
        Back to home
      </Link>
    </main>
  );
};

export default NotFound;