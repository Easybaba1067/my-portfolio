import { Link } from "react-router-dom";
import { useEffect, useRef } from "react";
import usePageMeta from "../use-page-meta";
import "../css-files/page-view.css";

const MainView = () => {
  usePageMeta({
    title: "The EasyB Studio | Web, Mobile & Custom Software Development",
    description:
      "The EasyB Studio builds high-performing websites, web apps, mobile apps, and custom software that solve real business problems and help brands grow.",
    image: "/profile-image.jpeg",
  });

  const pageTitle = useRef(null);
  const pageText = useRef(null);
  const pageActions = useRef(null);

  useEffect(() => {
    [pageTitle, pageText, pageActions].forEach((ref) => {
      if (ref.current) ref.current.classList.add("active");
    });
  }, []);

  return (
    <section className="main-view">
      <span className="hero-badge">
        <span className="hero-dot" aria-hidden="true"></span>
        Available for new projects
      </span>

      <h1 ref={pageTitle} className="big-heading highlight">
        Welcome to The EasyB Studio
      </h1>

      <div ref={pageText} className="header-text">
        <p>
          <strong>
            We Don't Just Build Software&mdash;We Solve Business Problems{". "}
          </strong>
          At The EasyB Studio, we help startups, entrepreneurs, and businesses
          overcome digital challenges with high-performing websites, web
          applications, mobile apps, and custom software built to grow your
          business and achieve real results.
        </p>
      </div>

      <div ref={pageActions} className="hero-actions">
        <a className="btn btn-primary" href="#contact">
          Start a project
          <i className="bi bi-arrow-right" aria-hidden="true"></i>
        </a>
        <Link className="btn btn-ghost" to="/projects">
          View our work
        </Link>
        <a
          className="hero-whatsapp"
          href="https://wa.me/2349137190738"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="bi bi-whatsapp" aria-hidden="true"></i>
          Chat on WhatsApp
        </a>
      </div>
    </section>
  );
};

export default MainView;
