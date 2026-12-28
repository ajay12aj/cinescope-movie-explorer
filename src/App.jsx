import { useEffect } from "react";

import {
  Route,
  Routes,
  useLocation,
} from "react-router-dom";

import Navbar from "./Components/layout/Navbar";
import Footer from "./Components/layout/Footer";

import Home from "./pages/Home";
import Search from "./pages/Search";
import MovieDetails from "./pages/MovieDetails";
import TVDetails from "./pages/TVDetails";
import Watchlist from "./pages/Watchlist";
import NotFound from "./pages/NotFound";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }, [pathname]);

  return null;
};

const App = () => {
  return (
    <>
      <ScrollToTop />

      <Navbar />

      <div className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/search" element={<Search />} />

          <Route
            path="/movie/:id"
            element={<MovieDetails />}
          />

          <Route
            path="/tv/:id"
            element={<TVDetails />}
          />

          <Route
            path="/watchlist"
            element={<Watchlist />}
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>

      <Footer />
    </>
  );
};

export default App;