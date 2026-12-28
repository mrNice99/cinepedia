import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="notice">
      <h1>Page not found</h1>
      <p>The address may be mistyped, or the page has moved.</p>
      <Link to="/" className="button button--primary">
        Browse movies
      </Link>
    </div>
  );
};

export default NotFound;
