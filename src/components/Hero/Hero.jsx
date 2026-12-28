import PropTypes from "prop-types";
import { imageUrl } from "../../helpers/tmdb";
import "./hero.scss";

// Full-width still from the film, with the title and details laid over it.
const Hero = ({ backdrop, title, poster, children }) => (
  <section className={`hero ${poster ? "hero--poster" : ""}`}>
    {backdrop && (
      <img
        className="hero__backdrop"
        src={imageUrl(backdrop, "w1280")}
        srcSet={`${imageUrl(backdrop, "w780")} 780w, ${imageUrl(
          backdrop,
          "w1280"
        )} 1280w, ${imageUrl(backdrop, "original")} 2400w`}
        sizes="100vw"
        alt=""
        onLoad={(event) => event.target.classList.add("is-loaded")}
      />
    )}
    <div className="wrap hero__content">
      {poster}
      <div className="hero__text">
        <h1 className={`hero__title ${title.length > 22 ? "is-long" : ""}`}>
          {title}
        </h1>
        {children}
      </div>
    </div>
  </section>
);

Hero.propTypes = {
  backdrop: PropTypes.string,
  title: PropTypes.string.isRequired,
  poster: PropTypes.node,
  children: PropTypes.node,
};

export default Hero;
