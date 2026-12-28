import { Search } from "lucide-react";

const SearchBar = ({
  value,
  onChange,
  onSubmit,
  placeholder = "Search for movies or TV shows...",
}) => {
  return (
    <form className="search-bar" onSubmit={onSubmit}>
      <Search size={21} />

      <input
        type="search"
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label="Search movies and series"
      />

      <button type="submit" className="button button-primary">
        Search
      </button>
    </form>
  );
};

export default SearchBar;