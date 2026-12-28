import "./footer.scss";

const SOCIAL = [
  ["Facebook", "https://www.facebook.com"],
  ["Twitter", "https://www.twitter.com"],
  ["Instagram", "https://www.instagram.com"],
];

const Footer = () => {
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div>
          <p>
            Have questions or feedback? We&apos;d love to hear from you. Reach
            out to our team at{" "}
            <a href="mailto:contact@cinepedia.com">contact@cinepedia.com</a>.
          </p>
        </div>
        <ul>
          {SOCIAL.map(([name, url]) => (
            <li key={name}>
              <a href={url} target="_blank" rel="noopener noreferrer">
                {name}
              </a>
            </li>
          ))}
        </ul>
        <ul>
          <li>
            <a href="https://www.wikipedia.org/">Terms of Use</a>
          </li>
          <li>
            <a href="https://www.wikipedia.org/">Privacy Policy</a>
          </li>
          <li>
            <a href="https://www.wikipedia.org/">Frequently Asked Questions</a>
          </li>
        </ul>
        <p className="footer__attribution">
          This product uses the TMDB API but is not endorsed or certified by
          TMDB.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
