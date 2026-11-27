import { useState } from "react";
import { Link } from "react-router-dom";
import {
  getProjectCategories,
  getProjects,
} from "../../project-utils";
import usePageMeta from "../../use-page-meta";
import ProjectCarousel from "./projects-carousel.component";

const ProjectShowcase = () => {
  const projects = getProjects();
  const categories = getProjectCategories();
  const [activeCategory, setActiveCategory] = useState("All");

  usePageMeta({
    title: "Projects | The EasyB Studio",
    description:
      "Explore web apps, mobile apps, e-commerce stores, and websites built by The EasyB Studio for real businesses.",
    image: projects[0]?.images[0],
  });

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section className="showcasing">
      <div className="projects-intro">
        <span className="eyebrow">Selected work</span>
        <h1>Products built to solve real problems</h1>
        <p>
          A look at the web apps, mobile apps, and storefronts we've designed
          and built. Open any project to see the screens, stack, and what it
          does.
        </p>
      </div>

      <div className="project-filters" role="group" aria-label="Filter projects">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`project-filter ${
              activeCategory === category ? "active" : ""
            }`}
            onClick={() => setActiveCategory(category)}
            aria-pressed={activeCategory === category}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="project-grid">
        {filteredProjects.map((project, index) => (
          <Link
            key={project.slug}
            className="project-card"
            to={`/projects/${project.slug}`}
            style={{ "--card-index": index }}
            aria-label={`View ${project.name} case study`}
          >
            <ProjectCarousel images={project.images} title={project.name} />

            <div className="project-card-body">
              <span className="project-card-category">{project.category}</span>
              <h2>{project.name}</h2>
              <p>{project.summary}</p>
              <ul className="project-stack" aria-label="Technology stack">
                {project.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
              <span className="project-card-cta">
                View case study
                <i className="bi bi-arrow-right" aria-hidden="true"></i>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default ProjectShowcase;
