import { Link } from "react-router-dom";
import usePageMeta from "../use-page-meta";

const NotFound = () => {
  usePageMeta({
    title: "Page not found | The EasyB Studio",
    description:
      "The page you are looking for does not exist. Explore our projects or get in touch with The EasyB Studio.",
  });

  return (
    <section className="not-found">
      <span className="not-found-code">404</span>
      <h1>This page took a wrong turn</h1>
      <p>
        The link may be broken or the page may have moved. Let's get you back to
        something useful.
      </p>
      <div className="not-found-actions">
        <Link className="btn btn-primary" to="/">
          Back home
          <i className="bi bi-arrow-right" aria-hidden="true"></i>
        </Link>
        <Link className="btn btn-ghost" to="/projects">
          Browse projects
        </Link>
      </div>
    </section>
  );
};

export default NotFound;
