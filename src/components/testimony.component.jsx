const Testimony = ({ testimony, handleTouchStart, handleTouchEnd }) => {
  const { image, small, text } = testimony;
  return (
    <article
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="testimony"
    >
      <div className="testimony-image">
        <img src={image} alt={small} loading="lazy" decoding="async" />
        <div className="testimony-rating" aria-label="Rated 5 out of 5">
          {Array.from({ length: 5 }).map((_, index) => (
            <i
              key={index}
              className="bi bi-star-fill"
              aria-hidden="true"
            ></i>
          ))}
        </div>
        <small>{small}</small>
      </div>
      <p>
        <i className="bi bi-chat-quote" aria-hidden="true"></i>
        <br />
        {text}
      </p>
    </article>
  );
};
export default Testimony;
