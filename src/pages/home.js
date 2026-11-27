import PageView from "../components/page-view.component";
import Expirence from "../components/expirence.component";
import About from "../components/portfolio-about.component";
import ImageSection from "../components/portfolio-image-section.component";
import Conversion from "../components/conversion.component";
import ResumeContact from "../components/resume-contact.component";
import Footer from "../components/potfolio-footer.component";
import ResumeCarousel from "../components/carousel.component";

const Home = () => {
  const scrollInto = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <PageView />
      <ImageSection />
      <About
        color={"portfolio-about-content"}
        button={"portfolio-btn"}
        scrollInto={scrollInto}
        head={"About The EasyB Studio"}
      />
      <Expirence />
      <Conversion />
      <ResumeCarousel />
      <ResumeContact />
      <Footer />
    </>
  );
};

export default Home;
