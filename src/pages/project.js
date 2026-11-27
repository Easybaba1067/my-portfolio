import ProjectShowcase from "../components/project-file/project-showcase.component";
import usePageMeta from "../use-page-meta";
import "../css-files/project.css";

const ProjectPage = () => {
  usePageMeta({
    title: "Projects | The EasyB Studio",
    description:
      "Explore web apps, mobile apps, e-commerce stores, and websites built by The EasyB Studio.",
  });

  return (
    <>
      <ProjectShowcase />
    </>
  );
};

export default ProjectPage;
