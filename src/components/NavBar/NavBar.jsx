import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import Search from "../Search/Search";
import "./navbar.scss";

const NavBar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header ${isScrolled ? "is-scrolled" : ""}`}>
      <div className="wrap site-header__row">
        <Link to="/" className="site-header__brand">
          Cinepedia
        </Link>
        <Search />
        <nav className="site-header__links">
          <NavLink to="/about">About</NavLink>
          <NavLink to="/support">Support</NavLink>
        </nav>
      </div>
    </header>
  );
};

export default NavBar;
