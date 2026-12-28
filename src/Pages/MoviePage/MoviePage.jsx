import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchMovie, imageUrl, pickTrailer } from "../../helpers/tmdb";
import {
  formatDate,
  formatLanguage,
  formatMoney,
  formatRuntime,
  formatYear,
} from "../../helpers/format";
import Hero from "../../components/Hero/Hero";
import TrailerDialog from "../../components/TrailerDialog/TrailerDialog";
import BillingBlock from "../../components/BillingBlock/BillingBlock";
import "./moviePage.scss";

const Message = ({ title, text, children }) => (
  <div className="notice">
    <h1>{title}</h1>
    <p>{text}</p>
    {children}
  </div>
);

Message.propTypes = {
  title: PropTypes.string.isRequired,
  text: PropTypes.string.isRequired,
  children: PropTypes.node,
};

const MoviePage = () => {
  const { movieId } = useParams();
  const navigate = useNavigate();
  const [isPlaying, setIsPlaying] = useState(false);
  const isValidId = /^\d+$/.test(movieId);

  const { data: movie, error, refetch } = useQuery(
    ["movie", movieId],
    () => fetchMovie(movieId),
    { enabled: isValidId }
  );

  useEffect(() => {
    setIsPlaying(false);
  }, [movieId]);

  useEffect(() => {
    document.title = movie ? `${movie.title} – Cinepedia` : "Cinepedia";
  }, [movie]);

  if (!isValidId || error?.response?.status === 404) {
    return (
      <Message
        title="Movie not found"
        text="There is no movie at this address. It may have been removed, or the link is mistyped."
      >
        <Link to="/" className="button button--primary">
          Browse movies
        </Link>
      </Message>
    );
  }

  if (error && !movie) {
    return (
      <Message
        title="This movie didn't load"
        text="The movie database didn't respond. Check your connection and try again."
      >
        <button
          type="button"
          className="button button--primary"
          onClick={() => refetch()}
        >
          Try again
        </button>
      </Message>
    );
  }

  if (!movie) {
    return (
      <div role="status">
        <span className="visually-hidden">Loading movie</span>
        <div className="skeleton movie__ghost" />
      </div>
    );
  }

  const trailer = pickTrailer(movie);
  const cast = movie.credits?.cast?.slice(0, 12) ?? [];
  // Opened from a shared link there is no history to go back to.
  const canGoBack = window.history.state?.idx > 0;

  const facts = [
    ["Release date", formatDate(movie.release_date)],
    ["Original language", formatLanguage(movie.original_language)],
    ["Status", movie.status],
    ["Budget", formatMoney(movie.budget)],
    ["Box office", formatMoney(movie.revenue)],
  ].filter(([, value]) => value);

  return (
    <article className="movie">
      <Hero
        backdrop={movie.backdrop_path}
        title={movie.title}
        poster={
          movie.poster_path && (
            <img
              className="movie__poster"
              src={imageUrl(movie.poster_path, "w500")}
              alt={`${movie.title} poster`}
            />
          )
        }
      >
        {movie.tagline && <p className="movie__tagline">{movie.tagline}</p>}
        <p className="hero__meta">
          <span>{formatYear(movie.release_date)}</span>
          <span>{formatRuntime(movie.runtime)}</span>
          <span>{movie.genres.map((genre) => genre.name).join(", ")}</span>
        </p>
        <p className="movie__score">
          {movie.vote_count > 0 ? (
            <>
              <strong>{movie.vote_average.toFixed(1)}</strong>
              <span>
                out of 10
                <br />
                {movie.vote_count.toLocaleString("en-US")} votes
              </span>
            </>
          ) : (
            <span>Not rated yet</span>
          )}
        </p>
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
          <button
            type="button"
            className="button"
            onClick={() => (canGoBack ? navigate(-1) : navigate("/"))}
          >
            {canGoBack ? "Back" : "All movies"}
          </button>
        </div>
      </Hero>

      <div className="wrap movie__about">
        <section>
          <h2>Overview</h2>
          <p className="movie__overview">
            {movie.overview || "No description has been added yet."}
          </p>
          {movie.homepage && (
            <p className="movie__site">
              <a href={movie.homepage} target="_blank" rel="noopener noreferrer">
                Official website
              </a>
            </p>
          )}
        </section>
        <dl className="movie__facts">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {cast.length > 0 && (
        <section className="wrap movie__cast">
          <h2>Cast</h2>
          <ul tabIndex={0} aria-label="Cast list, scrolls sideways">
            {cast.map((person) => (
              <li key={person.credit_id}>
                <div className="movie__portrait">
                  {person.profile_path ? (
                    <img
                      src={imageUrl(person.profile_path, "w185")}
                      alt=""
                      loading="lazy"
                    />
                  ) : (
                    <span aria-hidden="true">{person.name.charAt(0)}</span>
                  )}
                </div>
                <p className="movie__actor">{person.name}</p>
                <p className="movie__role">{person.character}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <BillingBlock movie={movie} />

      {isPlaying && trailer && (
        <TrailerDialog
          videoKey={trailer.key}
          title={movie.title}
          onClose={() => setIsPlaying(false)}
        />
      )}
    </article>
  );
};

export default MoviePage;
