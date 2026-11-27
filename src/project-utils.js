import projects from "./my-projects";

export const projectToSlug = (title) =>
  title.toLowerCase().replace(/_/g, "-");

export const getProjects = () =>
  Object.entries(projects).map(([title, project]) => ({
    ...project,
    title,
    slug: projectToSlug(title),
  }));

export const getProjectBySlug = (slug) =>
  getProjects().find((project) => project.slug === slug) || null;

export const getProjectCategories = () => [
  "All",
  ...new Set(getProjects().map((project) => project.category)),
];
