import { Fragment } from "react";
import PropTypes from "prop-types";
import "./billingBlock.scss";

// The order credits run in at the foot of a film poster: director comes last.
const ROLES = [
  ["casting by", ["Casting"]],
  ["music by", ["Original Music Composer"]],
  ["costumes by", ["Costume Design"]],
  ["edited by", ["Editor"]],
  ["production designer", ["Production Design"]],
  ["director of photography", ["Director of Photography"]],
  ["executive producers", ["Executive Producer"]],
  ["produced by", ["Producer"]],
  ["written by", ["Screenplay", "Writer"]],
  ["directed by", ["Director"]],
];

const BillingBlock = ({ movie }) => {
  const crew = movie.credits?.crew ?? [];
  const stars = (movie.credits?.cast ?? []).slice(0, 3);
  const studios = (movie.production_companies ?? []).slice(0, 2);

  const credits = ROLES.map(([label, jobs]) => ({
    label,
    names: [
      ...new Set(
        crew.filter((p) => jobs.includes(p.job)).map((p) => p.name)
      ),
    ].slice(0, 4),
  })).filter((credit) => credit.names.length > 0);

  if (credits.length === 0) return null;

  return (
    <section className="billing wrap" aria-label="Full credits">
      {studios.length > 0 && (
        <p className="billing__studios">
          {studios.map((studio) => studio.name).join(" and ")}{" "}
          {studios.length > 1 ? "present" : "presents"}
        </p>
      )}
      <p className="billing__stars">
        {stars.map((star) => (
          <span key={star.id}>{star.name}</span>
        ))}
      </p>
      <p className="billing__title">{movie.title}</p>
      <p className="billing__crew">
        {credits.map(({ label, names }) => (
          <span key={label} className="billing__credit">
            <span className="billing__role">{label}</span>{" "}
            {names.map((name) => (
              // The space sits outside the name so lines can break between names.
              <Fragment key={name}>
                <span className="billing__name">{name}</span>{" "}
              </Fragment>
            ))}
          </span>
        ))}
      </p>
    </section>
  );
};

BillingBlock.propTypes = {
  movie: PropTypes.shape({
    title: PropTypes.string,
    production_companies: PropTypes.array,
    credits: PropTypes.shape({ cast: PropTypes.array, crew: PropTypes.array }),
  }).isRequired,
};

export default BillingBlock;
