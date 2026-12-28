import { useState } from "react";

import {
  Bookmark,
  Clapperboard,
  Menu,
  Search,
  X,
} from "lucide-react";

import {
  Link,
  NavLink,
  useLocation,
  useNavigate,
} from "react-router-dom";

const Navbar = () => {
  const [searchText, setSearchText] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const handleSearch = (event) => {
    event.preventDefault();

    const query = searchText.trim();

    if (!query) return;

    navigate(`/search?query=${encodeURIComponent(query)}`);
    setSearchText("");
    setMobileOpen(false);
  };

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-icon">
            <Clapperboard size={23} />
          </span>

          <span>
            CINE<span className="brand-highlight">SCOPE</span>
          </span>
        </Link>

        <nav className={`nav-links ${mobileOpen ? "nav-open" : ""}`}>
          <NavLink to="/" onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink
            to="/search"
            onClick={closeMenu}
            className={
              location.pathname === "/search" ? "active" : ""
            }
          >
            Discover
          </NavLink>

          <NavLink to="/watchlist" onClick={closeMenu}>
            <Bookmark size={16} />
            Watchlist
          </NavLink>
        </nav>

        <div className="navbar-actions">
          <form className="nav-search" onSubmit={handleSearch}>
            <Search size={17} />

            <input
              type="search"
              placeholder="Search movies..."
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              aria-label="Search movies and series"
            />
          </form>

          <button
            className="mobile-menu-button"
            onClick={() => setMobileOpen((previous) => !previous)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;