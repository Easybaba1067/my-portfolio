import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProjectBySlug, getProjects } from "../project-utils";
import usePageMeta from "../use-page-meta";
import "../css-files/project-details.css";

const ProjectDetails = () => {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const projects = getProjects();
  const images = project?.images ?? [];
  const [index, setIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const touchStartX = useRef(null);
  const touchEndX = useRef(null);
  const closeButtonRef = useRef(null);

  usePageMeta({
    title: project
      ? `${project.name} | The EasyB Studio`
      : "Project not found | The EasyB Studio",
    description: project?.summary,
    image: images[0],
  });

  useEffect(() => {
    setIndex(0);
    setLightboxOpen(false);
  }, [slug]);

  useEffect(() => {
    const handleKey = (event) => {
      if (!images.length) return;

      if (event.key === "Escape" && lightboxOpen) {
        setLightboxOpen(false);
        return;
      }

      if (event.key === "ArrowRight") {
        setIndex((previous) => (previous + 1) % images.length);
      } else if (event.key === "ArrowLeft") {
        setIndex(
          (previous) => (previous - 1 + images.length) % images.length,
        );
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [images.length, lightboxOpen]);

  useEffect(() => {
    document.body.classList.toggle("no-scroll", lightboxOpen);
    if (lightboxOpen && closeButtonRef.current) {
      closeButtonRef.current.focus();
    }
    return () => document.body.classList.remove("no-scroll");
  }, [lightboxOpen]);

  const previousImage = () =>
    setIndex((previous) => (previous - 1 + images.length) % images.length);

  const nextImage = () => setIndex((previous) => (previous + 1) % images.length);

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    touchEndX.current = event.changedTouches[0].clientX;
    if (touchStartX.current === null || touchEndX.current === null) return;

    const distance = touchStartX.current - touchEndX.current;
    if (distance > 50) {
      nextImage();
    } else if (distance < -50) {
      previousImage();
    }

    touchStartX.current = null;
    touchEndX.current = null;
  };

  if (!project) {
    return (
      <div className="project-details project-details-empty">
        <h1>Project not found</h1>
        <p>The project you're looking for may have moved.</p>
        <Link to="/projects" className="project-back">
          <i className="bi bi-arrow-left" aria-hidden="true"></i>
          Back to projects
        </Link>
      </div>
    );
  }

  const currentPosition = projects.findIndex((item) => item.slug === slug);
  const previousProject =
    projects[(currentPosition - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentPosition + 1) % projects.length];

  return (
    <div className="project-details">
      <div className="project-details-inner">
        <div className="project-details-top">
          <Link to="/projects" className="project-back">
            <i className="bi bi-arrow-left" aria-hidden="true"></i>
            All projects
          </Link>
          <span className="project-counter">
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(images.length).padStart(2, "0")}
          </span>
        </div>

        <header className="project-hero">
          <span className="project-category">{project.category}</span>
          <h1 className="project-details-title">{project.name}</h1>
          <p className="project-summary">{project.summary}</p>
          <dl className="project-meta">
            <div>
              <dt>Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>Stack</dt>
              <dd>{project.stack.join(" · ")}</dd>
            </div>
          </dl>
        </header>

        <div className="project-gallery">
          <button
            className="gallery-nav prev"
            type="button"
            onClick={previousImage}
            aria-label="Previous image"
          >
            <i className="bi bi-chevron-left" aria-hidden="true"></i>
          </button>

          <figure
            className="gallery-stage"
            key={index}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <img
              src={images[index]}
              alt={`${project.name} screenshot ${index + 1}`}
              decoding="async"
            />
            <button
              type="button"
              className="gallery-zoom"
              onClick={() => setLightboxOpen(true)}
              aria-label="Open image full screen"
            >
              <i className="bi bi-arrows-fullscreen" aria-hidden="true"></i>
            </button>
          </figure>

          <button
            className="gallery-nav next"
            type="button"
            onClick={nextImage}
            aria-label="Next image"
          >
            <i className="bi bi-chevron-right" aria-hidden="true"></i>
          </button>
        </div>

        <div className="gallery-thumbs" aria-label="Project images">
          {images.map((image, imageIndex) => (
            <button
              key={`${image}-${imageIndex}`}
              type="button"
              className={`gallery-thumb ${
                imageIndex === index ? "active" : ""
              }`}
              onClick={() => setIndex(imageIndex)}
              aria-label={`Go to image ${imageIndex + 1}`}
              aria-current={imageIndex === index}
            >
              <img src={image} alt="" loading="lazy" decoding="async" />
            </button>
          ))}
        </div>

        <section className="project-case-study">
          <div className="case-study-card">
            <h2>What we built</h2>
            <p>{project.summary}</p>
          </div>
          <div className="case-study-card">
            <h2>Highlights</h2>
            <ul>
              {project.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </div>
        </section>

        <nav className="project-pagination" aria-label="Project navigation">
          <Link
            to={`/projects/${previousProject.slug}`}
            className="project-pagination-link prev"
          >
            <span>Previous project</span>
            <strong>
              <i className="bi bi-arrow-left" aria-hidden="true"></i>
              {previousProject.name}
            </strong>
          </Link>
          <Link
            to={`/projects/${nextProject.slug}`}
            className="project-pagination-link next"
          >
            <span>Next project</span>
            <strong>
              {nextProject.name}
              <i className="bi bi-arrow-right" aria-hidden="true"></i>
            </strong>
          </Link>
        </nav>
      </div>

      {lightboxOpen && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} image ${index + 1} of ${images.length}`}
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close full screen image"
            ref={closeButtonRef}
          >
            <i className="bi bi-x-lg" aria-hidden="true"></i>
          </button>

          <button
            type="button"
            className="lightbox-nav prev"
            onClick={(event) => {
              event.stopPropagation();
              previousImage();
            }}
            aria-label="Previous image"
          >
            <i className="bi bi-chevron-left" aria-hidden="true"></i>
          </button>

          <img
            src={images[index]}
            alt={`${project.name} screenshot ${index + 1}`}
            onClick={(event) => event.stopPropagation()}
          />

          <button
            type="button"
            className="lightbox-nav next"
            onClick={(event) => {
              event.stopPropagation();
              nextImage();
            }}
            aria-label="Next image"
          >
            <i className="bi bi-chevron-right" aria-hidden="true"></i>
          </button>

          <span className="lightbox-counter">
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(images.length).padStart(2, "0")}
          </span>
        </div>
      )}
    </div>
  );
};

export default ProjectDetails;
