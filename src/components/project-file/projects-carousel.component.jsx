import { useEffect, useState } from "react";

const ProjectCarousel = ({ images, title }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || images.length < 2) return undefined;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [images.length, isPaused]);

  const image = images[currentIndex];

  return (
    <div
      className="image-carousel"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <img
        src={image}
        alt={`${title} screenshot ${currentIndex + 1}`}
        loading="lazy"
        decoding="async"
      />
      {images.length > 1 && (
        <span className="image-carousel-count" aria-hidden="true">
          {currentIndex + 1}/{images.length}
        </span>
      )}
    </div>
  );
};
export default ProjectCarousel;
