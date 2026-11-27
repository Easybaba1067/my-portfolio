import "../css-files/navbar.css";
import ResumeView from "../components/resume-view.component";
import Background from "../components/resume-background.component";
import usePageMeta from "../use-page-meta";

const Resume = () => {
  usePageMeta({
    title: "Our Expert | The EasyB Studio",
    description:
      "Meet Oluwole Israel, a full-stack web and mobile developer building fast, scalable, and user-friendly digital products for growing businesses.",
    image: "/profile-image.jpeg",
  });

  return (
    <>
      <ResumeView />
      <Background />
    </>
  );
};

export default Resume;
