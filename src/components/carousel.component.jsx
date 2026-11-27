import { useState, useEffect, useRef } from "react";
import testimonies from "../testimont-data";
import Testimony from "./testimony.component";

const ResumeCarousel = () => {
  const careerStyle = {
    fontSize: "3rem",
    padding: "20px",
    color: "var(--brand-500)",
  };

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(null);
  const touchEndX = useRef(null);

  useEffect(() => {
    if (isPaused) return undefined;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonies.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    touchEndX.current = e.changedTouches[0].clientX;
    handleSwipe();
  };

  const handleSwipe = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    const threshold = 50;
    if (distance > threshold) {
      nextBtn();
    } else if (distance < -threshold) {
      previousBtn();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const nextBtn = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonies.length);
  };

  const previousBtn = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + testimonies.length) % testimonies.length,
    );
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const fillterdTestimony = testimonies[currentIndex];

  return (
    <section
      className="carousel"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <h2 className="section-title">What clients say</h2>

      <div className="carousel-details">
        <button
          type="button"
          className="slide-hide"
          onClick={previousBtn}
          aria-label="Previous testimonial"
        >
          <i className="bi bi-caret-left-fill" style={careerStyle}></i>
        </button>
        <div aria-live="polite" aria-atomic="true">
          <Testimony
            testimony={fillterdTestimony}
            handleTouchStart={handleTouchStart}
            handleTouchEnd={handleTouchEnd}
          />
        </div>
        <button
          type="button"
          className="slide-hide"
          onClick={nextBtn}
          aria-label="Next testimonial"
        >
          <i className="bi bi-caret-right-fill" style={careerStyle}></i>
        </button>
      </div>

      <div className="dots">
        {testimonies.map((testimony, index) => (
          <button
            key={testimony.small}
            type="button"
            onClick={() => goToSlide(index)}
            className={index === currentIndex ? "active" : ""}
            aria-label={`Show testimonial ${index + 1} of ${testimonies.length}`}
            aria-current={index === currentIndex}
          ></button>
        ))}
      </div>
    </section>
  );
};

export default ResumeCarousel;
