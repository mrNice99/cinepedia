//other
import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { useQuery } from "@tanstack/react-query";
import { Link, useSearchParams } from "react-router-dom";
//helper
import {
  fetchMovie,
  fetchPopular,
  pickTrailer,
  searchMovies,
} from "../../helpers/tmdb";
import { formatRuntime, formatYear } from "../../helpers/format";
//components
import Card from "../../components/Card/Card";
import Loader from "../../components/Loader/Loader";
import TrailerDialog from "../../components/TrailerDialog/TrailerDialog";
import Hero from "../../components/Hero/Hero";
//style
import "./home.scss";

const useDebounced = (value, delay) => {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
};

const Featured = ({ id }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const { data: movie, isError } = useQuery(["movie", String(id)], () =>
    fetchMovie(id)
  );

  // Without its details there is no hero; keep the list clear of the header.
  if (isError) return <div className="home__spacer" />;
  if (!movie) return <div className="skeleton home__hero-ghost" />;

  const trailer = pickTrailer(movie);

  return (
    <Hero backdrop={movie.backdrop_path} title={movie.title}>
      <p className="hero__meta">
        {movie.vote_average > 0 && (
          <span className="hero__rating">★ {movie.vote_average.toFixed(1)}</span>
        )}
        <span>{formatYear(movie.release_date)}</span>
        <span>{formatRuntime(movie.runtime)}</span>
        <span>{movie.genres.map((genre) => genre.name).join(", ")}</span>
      </p>
      <p className="home__overview">{movie.overview}</p>
      <div className="hero__actions">
        {trailer && (
          <button
            type="button"
            className="button button--primary"
            onClick={() => setIsPlaying(true)}
          >
            Watch trailer
          </button>
        )}
        <Link to={`/movie/${movie.id}`} className="button">
          View details
        </Link>
      </div>
      {isPlaying && (
        <TrailerDialog
          videoKey={trailer.key}
          title={movie.title}
          onClose={() => setIsPlaying(false)}
        />
      )}
    </Hero>
  );
};

Featured.propTypes = { id: PropTypes.number.isRequired };

const Home = () => {
  const [params] = useSearchParams();
  const query = (params.get("q") ?? "").trim();
  const searchTerm = useDebounced(query, 300);
  const isSearching = query !== "";

  const popular = useQuery(["popular"], fetchPopular);
  const results = useQuery(
    ["search", searchTerm],
    () => searchMovies(searchTerm),
    { enabled: searchTerm !== "", keepPreviousData: true }
  );

  const active = isSearching ? results : popular;
  const movies = active.data ?? [];
  const isWaiting =
    active.isInitialLoading || (isSearching && searchTerm === "");
  const featured = popular.data?.find((movie) => movie.backdrop_path);

  useEffect(() => {
    document.title = "Cinepedia";
  }, []);

  return (
    <>
      {!isSearching &&
        (featured ? (
          <Featured key={featured.id} id={featured.id} />
        ) : popular.isLoading ? (
          <div className="skeleton home__hero-ghost" />
        ) : (
          <div className="home__spacer" />
        ))}

      <section
        className={`wrap home__list ${isSearching ? "is-searching" : ""}`}
        aria-live="polite"
      >
        <h2>
          {isSearching ? `Results for “${query}”` : "Popular right now"}
        </h2>

        {active.isError ? (
          <div className="notice notice--inline">
            <p>Movies couldn&apos;t be loaded. Check your connection.</p>
            <button
              type="button"
              className="button"
              onClick={() => active.refetch()}
            >
              Try again
            </button>
          </div>
        ) : isWaiting ? (
          <Loader />
        ) : movies.length === 0 ? (
          <div className="notice notice--inline">
            <p>
              No movies match “{query}”. Check the spelling or try the original
              title.
            </p>
          </div>
        ) : (
          <div className="movie-grid">
            {movies.map((movie) => (
              <Card key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </section>
    </>
  );
};

export default Home;
