import { useEffect, useMemo, useState } from "react";

const Footer = () => {
  const [visible, setVisible] = useState({});
  const refs = useMemo(
    () => ({
      h1: { current: null },
      mail: { current: null },
      number: { current: null },
      linkedin: { current: null },
      facebook: { current: null },
    }),
    [],
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible((prev) => ({
              ...prev,
              [entry.target.dataset.id]: true,
            }));
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 },
    );

    Object.values(refs).forEach((ref) => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => observer.disconnect();
  }, [refs]);

  return (
    <footer className="portfolio-contact">
      <span className="eyebrow">Let's build something</span>
      <h1
        ref={refs.h1}
        data-id="h1"
        className={`${visible["h1"] ? "slide-in" : ""}`}
      >
        Let's work on great things together
      </h1>

      <div className="contact-grid">
        <div
          ref={refs.mail}
          data-id="mail"
          className={`mail ${visible["mail"] ? "slide-in" : ""}`}
        >
          <i
            className="devicon-google-plain colored"
            aria-hidden="true"
            style={{ fontSize: "1.5rem", color: "var(--brand-500)" }}
          ></i>
          <p>
            <a href="mailto:theeasybstudio@gmail.com">
              theeasybstudio@gmail.com
            </a>
          </p>
        </div>

        <div
          ref={refs.number}
          data-id="number"
          className={`number ${visible["number"] ? "slide-in" : ""}`}
        >
          <i
            className="bi bi-whatsapp"
            aria-hidden="true"
            style={{ fontSize: "1.5rem", color: "var(--brand-500)" }}
          ></i>
          <p>
            <a
              href="https://wa.me/2349137190738"
              target="_blank"
              rel="noopener noreferrer"
            >
              +234-913-719-0738
            </a>
          </p>
        </div>

        <div
          ref={refs.linkedin}
          data-id="linkedin"
          className={`linkedin ${visible["linkedin"] ? "slide-in" : ""}`}
        >
          <i
            className="devicon-linkedin-plain colored"
            aria-hidden="true"
            style={{ fontSize: "1.5rem", color: "var(--brand-500)" }}
          ></i>
          <p>
            <a
              href="https://www.linkedin.com/in/olasunkanmi-israel-37a967449"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </p>
        </div>

        <div
          ref={refs.facebook}
          data-id="facebook"
          className={`facebook ${visible["facebook"] ? "slide-in" : ""}`}
        >
          <i
            className="devicon-facebook-plain colored"
            aria-hidden="true"
            style={{ fontSize: "1.5rem", color: "var(--brand-500)" }}
          ></i>
          <p>
            <a
              href="https://www.facebook.com/Oluwoleisraeldev"
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
