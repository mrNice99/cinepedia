import "./loader.scss";

// Placeholder in the shape of the poster grid, so the page doesn't jump.
const Loader = () => (
  <div className="movie-grid" role="status">
    <span className="visually-hidden">Loading movies</span>
    {Array.from({ length: 10 }, (_, index) => (
      <div key={index} className="skeleton movie-grid__ghost" />
    ))}
  </div>
);

export default Loader;
