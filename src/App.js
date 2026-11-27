import { Routes, Route } from "react-router-dom";
import NavBar from "./components/nav-bar.component";
import ScrollToTop from "./components/scroll-to-top";
import Home from "./pages/home";
import Resume from "./pages/resume";
import ProjectPage from "./pages/project";
import ProjectDetails from "./pages/project-details";
import NotFound from "./pages/not-found";
import "./App.css";
import "./css-files/mobile.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "devicon/devicon.min.css";

function App() {
  return (
    <div className="app-shell">
      <div className="ambient-glow" aria-hidden="true"></div>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<NavBar />}>
          <Route index element={<Home />} />
          <Route path="resume" element={<Resume />} />
          <Route path="projects" element={<ProjectPage />} />
          <Route path="projects/:slug" element={<ProjectDetails />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
