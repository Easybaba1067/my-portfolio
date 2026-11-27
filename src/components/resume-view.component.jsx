import { Link } from "react-router-dom";
import "../css-files/resume.css";

const ResumeView = () => {
  return (
    <section className="resume-view">
      <div className="introduction">
        <div className="profile-pic">
          <img src="/profile-image.jpeg" alt="Oluwole Israel" />
        </div>
        <div>
          <h1>
            I'm <span className="highlight">Oluwole Israel</span>
          </h1>
          <h2>MERN Full-Stack Web Developer</h2>
          <h2>Mobile Application Developer</h2>
        </div>
      </div>

      <div className="resume-actions">
        <a
          className="btn btn-primary"
          href="/Oluwole Israel Olasunkanmi.pdf"
          download
        >
          <i className="bi bi-download" aria-hidden="true"></i>
          Download CV
        </a>
        <Link className="btn btn-ghost" to="/projects">
          View projects
        </Link>
        <a className="btn btn-ghost" href="#contact">
          Contact me
        </a>
      </div>

      <div className="qoute">
        <div className="qoute-text">
          <h2 className="highlight">You can count on me</h2>
          <p>
            <i className="bi bi-quote highlight" aria-hidden="true"></i> As an
            expert, I blend innovation and technology. With expertise in
            MERN-STACK, HTML and CSS, Dart & Flutter, I craft web and mobile
            applications, and delve into the realm of machine learning. Driven
            by passion, powered by code.
          </p>
        </div>
      </div>
    </section>
  );
};
export default ResumeView;
