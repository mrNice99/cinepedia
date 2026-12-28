import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { imageUrl } from "../../helpers/tmdb";
import { formatYear } from "../../helpers/format";
import "./card.scss";

const Card = ({ movie }) => {
  const { id, title, poster_path, release_date, vote_average } = movie;

  return (
    <Link to={`/movie/${id}`} className="card">
      <div className="card__poster">
        {poster_path ? (
          <img
            src={imageUrl(poster_path, "w342")}
            srcSet={`${imageUrl(poster_path, "w342")} 342w, ${imageUrl(
              poster_path,
              "w500"
            )} 500w`}
            sizes="(max-width: 560px) 45vw, 240px"
            alt=""
            loading="lazy"
          />
        ) : (
          <span className="card__missing">No poster yet</span>
        )}
      </div>
      <h3 className="card__title">{title}</h3>
      <p className="card__meta">
        <span>{formatYear(release_date)}</span>
        {vote_average > 0 && (
          <span className="card__rating">
            <span aria-hidden="true">★</span>
            <span className="visually-hidden">Rating </span>
            {vote_average.toFixed(1)}
          </span>
        )}
      </p>
    </Link>
  );
};

Card.propTypes = {
  movie: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    poster_path: PropTypes.string,
    release_date: PropTypes.string,
    vote_average: PropTypes.number,
  }).isRequired,
};

export default Card;
