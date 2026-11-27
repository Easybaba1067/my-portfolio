import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import Logo from ".././easybaba icon.png";
import "../css-files/navbar.css";
import MobileNav from "./navbar";

const WhatsAppFloat = () => (
  <a
    className="whatsapp-float"
    href="https://wa.me/2349137190738"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat with The EasyB Studio on WhatsApp"
  >
    <i className="bi bi-whatsapp" aria-hidden="true"></i>
  </a>
);

const NavBar = () => {
  const [activeNav, setActiveNav] = useState(false);
  const [isBlack, setIsBlack] = useState(() =>
    document.body.classList.contains("active"),
  );
  const location = useLocation();
  const currentYear = new Date().getFullYear();

  const changeBackground = () => setIsBlack((previous) => !previous);

  const navigator = () => setActiveNav((previous) => !previous);

  useEffect(() => {
    document.body.classList.toggle("active", isBlack);
    try {
      window.localStorage.setItem("theme", isBlack ? "dark" : "light");
    } catch (error) {
      // Storage can be unavailable in private browsing.
    }
  }, [isBlack]);

  useEffect(() => {
    setActiveNav(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.classList.toggle("no-scroll", activeNav);
    return () => document.body.classList.remove("no-scroll");
  }, [activeNav]);

  const careerStyle = {
    fontSize: "0.8rem",
    padding: "10px",
    color: "var(--brand-500)",
  };

  const navLinkClass = ({ isActive }) =>
    isActive ? "nav-link active" : "nav-link";

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <div className="nav-bar">
        <div className="logo">
          <Link to="/" aria-label="The EasyB Studio home">
            <img src={Logo} alt="The EasyB Studio logo" />
          </Link>
          <h4>The EasyB Studios</h4>
          <button
            type="button"
            className="nav-toggle"
            onClick={navigator}
            aria-label={activeNav ? "Close menu" : "Open menu"}
            aria-expanded={activeNav}
            aria-controls="mobile-navigation"
          >
            {activeNav ? (
              <i className="bi bi-x-lg" aria-hidden="true"></i>
            ) : (
              <i className="bi bi-list" aria-hidden="true"></i>
            )}
          </button>
        </div>

        <nav className="nav" aria-label="Primary">
          <ul className="nav-list">
            <li>
              <button
                type="button"
                onClick={changeBackground}
                className={isBlack ? "theme active" : "theme"}
                aria-label={
                  isBlack ? "Switch to light mode" : "Switch to dark mode"
                }
                aria-pressed={isBlack}
              >
                <i
                  className="mode1 bi bi-sun"
                  aria-hidden="true"
                  style={careerStyle}
                ></i>
                <i
                  className="mode2 bi bi-moon"
                  aria-hidden="true"
                  style={careerStyle}
                ></i>
              </button>
            </li>

            <li>
              <NavLink className={navLinkClass} to="/" end>
                Easyb
              </NavLink>
            </li>

            <li>
              <NavLink className={navLinkClass} to="/resume">
                Our Expert
              </NavLink>
            </li>

            <li>
              <NavLink className={navLinkClass} to="/projects">
                Projects
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>

      <MobileNav
        isActive={activeNav}
        isBlack={isBlack}
        changeBackground={changeBackground}
      />

      {activeNav && (
        <button
          type="button"
          className="nav-overlay"
          onClick={navigator}
          aria-label="Close menu"
        ></button>
      )}

      {!activeNav && <WhatsAppFloat />}

      <main id="main-content">
        <Outlet />
      </main>

      <footer className="footer">
        &copy; {currentYear} The EasyB Studio. All rights reserved.
      </footer>
    </>
  );
};

export default NavBar;
