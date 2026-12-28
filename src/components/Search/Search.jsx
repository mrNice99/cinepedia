import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import "./search.scss";

// The query lives in the URL (/?q=dune), so Back and shared links work.
const Search = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [params] = useSearchParams();
  const query = pathname === "/" ? params.get("q") ?? "" : "";

  const onChange = (event) => {
    const value = event.target.value;
    navigate(
      { pathname: "/", search: value ? `?q=${encodeURIComponent(value)}` : "" },
      { replace: pathname === "/" }
    );
  };

  return (
    <form
      className="search"
      role="search"
      onSubmit={(event) => event.preventDefault()}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="10.5" cy="10.5" r="7.5" />
        <path d="m16 16 5 5" />
      </svg>
      <label className="visually-hidden" htmlFor="movie-search">
        Search movies
      </label>
      <input
        id="movie-search"
        type="search"
        placeholder="Search movies"
        autoComplete="off"
        value={query}
        onChange={onChange}
      />
    </form>
  );
};

export default Search;
