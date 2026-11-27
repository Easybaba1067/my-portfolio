import { NavLink } from "react-router-dom";

import "../css-files/mobile.css";

const MobileNav = ({ isActive, isBlack, changeBackground }) => {
  const careerStyle = {
    fontSize: "0.8rem",
    padding: "10px",
    color: "var(--brand-500)",
  };

  const navLinkClass = ({ isActive: linkActive }) =>
    linkActive ? "mobile-nav-link active" : "mobile-nav-link";

  return (
    <nav
      id="mobile-navigation"
      className={`mobile-navbar ${isActive ? "active" : ""}`}
      aria-label="Mobile"
      aria-hidden={!isActive}
      inert={isActive ? undefined : ""}
    >
      <div className="mobile-nav">
        <ul className="mobile-nav-list">
          <li>
            <NavLink className={navLinkClass} to="/" end>
              Easyb
            </NavLink>
          </li>
          <li>
            <NavLink className={navLinkClass} to="/resume">
              Our expert
            </NavLink>
          </li>
          <li>
            <NavLink className={navLinkClass} to="/projects">
              Projects
            </NavLink>
          </li>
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
        </ul>
      </div>
      <div className="nav-footer">
        <div className="linkedin">
          <i
            className="devicon-linkedin-plain colored"
            aria-hidden="true"
            style={{
              fontSize: "1.5rem",
              color: "var(--brand-500)",
            }}
          ></i>
          <p>
            <a
              href="https://www.linkedin.com/in/olasunkanmi-israel-37a967449"
              target="_blank"
              rel="noopener noreferrer"
            >
              linkedin
            </a>
          </p>
        </div>
        <div className="facebook">
          <i
            className="devicon-facebook-plain colored"
            aria-hidden="true"
            style={{
              fontSize: "1.5rem",
              color: "var(--brand-500)",
            }}
          ></i>
          <p>
            <a
              href="https://www.facebook.com/Oluwoleisraeldev"
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook
            </a>
          </p>
        </div>
        <div className="mail">
          <i
            className="devicon-google-plain colored"
            aria-hidden="true"
            style={{
              fontSize: "1.5rem",
              color: "var(--brand-500)",
            }}
          ></i>
          <p>
            <a href="mailto:theeasybstudio@gmail.com">
              theeasybstudio@gmail.com
            </a>
          </p>
        </div>
        <div className="number">
          <i
            className="bi bi-whatsapp"
            aria-hidden="true"
            style={{
              fontSize: "1.5rem",
              color: "var(--brand-500)",
            }}
          ></i>
          <p>
            <a
              href="https://wa.me/2349137190738"
              target="_blank"
              rel="noopener noreferrer"
            >
              +234-913-719-0738
            </a>
          </p>
        </div>
      </div>
    </nav>
  );
};

export default MobileNav;
