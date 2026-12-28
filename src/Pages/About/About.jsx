import { useEffect } from "react";

const About = () => {
  useEffect(() => {
    document.title = "About – Cinepedia";
  }, []);

  return (
    <div className="prose">
      <header>
        <h1>About Cinepedia: Your Ultimate Movie Database</h1>
        <p>
          Welcome to Cinepedia, your go-to destination for all things movies!
          Whether you&apos;re a cinephile, a casual moviegoer, or just looking
          to explore the world of cinema, Cinepedia is here to provide you with
          a comprehensive and user-friendly movie database
        </p>
      </header>
      <section>
        <h2>Our Mission</h2>
        <p>
          At Cinepedia, our mission is to create a centralized hub of
          information for movie enthusiasts worldwide. We understand the passion
          that people have for movies, and our goal is to cater to that passion
          by offering a one-stop platform that encompasses everything from
          classic films to the latest releases.
        </p>
      </section>
      <section>
        <h2>What We Offer</h2>
        <p>
          <strong>Extensive Movie Catalog:</strong> Our database boasts a vast
          collection of movies from various genres, eras, and countries. Whether
          you&apos;re into action, romance, comedy, or documentaries,
          you&apos;ll find something to pique your interest.
        </p>
        <p>
          <strong>Detailed Information:</strong> Get in-depth details about your
          favorite movies, including cast and crew information, synopses,
          release dates, and much more. We&apos;re committed to providing
          accurate and up-to-date information.
        </p>
        <p>
          <strong>User Interaction:</strong> Cinepedia isn&apos;t just a
          database; it&apos;s a community. Engage with fellow movie enthusiasts
          through reviews, ratings, and discussions. Share your thoughts,
          recommendations, and insights, and connect with like-minded
          individuals.
        </p>
      </section>
      <section>
        <h2>Contact Us</h2>
        <p>
          Have a question, suggestion, or just want to say hi? Feel free to
          reach out to us at{" "}
          <a href="mailto:contact@cinepedia.com">contact@cinepedia.com</a>. Your
          feedback is invaluable in helping us improve and grow.
        </p>
      </section>
    </div>
  );
};

export default About;
