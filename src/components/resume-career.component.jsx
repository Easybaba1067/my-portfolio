import { useEffect, useMemo, useState } from "react";

const Career = () => {
  const [visible, setVisible] = useState({});
  const refs = useMemo(
    () => ({
      h1: { current: null },
      h2_1: { current: null },
      p_1: { current: null },
      h2_2: { current: null },
      p_2: { current: null },
      h2_3: { current: null },
      p_3: { current: null },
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

  const careerStyle = {
    fontSize: "1.4rem",
    padding: "10px",
    color: "var(--brand-500)",
  };

  return (
    <section className="career">
      <div className="career-wrap">
        <h1
          ref={refs.h1}
          data-id="h1"
          className={`${visible["h1"] ? "slide-in" : ""}`}
        >
          What I do <i className="bi bi-briefcase" style={careerStyle}></i>
          <div className="line"></div>
        </h1>

        <span></span>
      </div>

      <div className="career-summary">
        <div className="career-info">
          <div className="career-flex">
            <h2
              ref={refs.h2_1}
              data-id="h2_1"
              className={`${visible["h2_1"] ? "slide-in" : ""}`}
            >
              Web development
            </h2>
          </div>
          <p
            ref={refs.p_1}
            data-id="p_1"
            className={`${visible["p_1"] ? "slide-in" : ""}`}
          >
            I build fast, secure, and responsive websites and web applications
            that help businesses grow. From intuitive user interfaces to
            powerful backend systems, I create scalable solutions with seamless
            authentication, API integration, and database management—delivering
            digital experiences that are reliable, user-friendly, and built for
            performance.
          </p>
        </div>

        <div className="career-info">
          <div className="career-flex">
            <h2
              ref={refs.h2_2}
              data-id="h2_2"
              className={`${visible["h2_2"] ? "slide-in" : ""}`}
            >
              UI/UX designing
            </h2>
          </div>
          <p
            ref={refs.p_2}
            data-id="p_2"
            className={`${visible["p_2"] ? "slide-in" : ""}`}
          >
            As a UI/UX designer, I design user-friendly interfaces and enhance
            user experiences. I conduct research, create wireframes, and develop
            prototypes to ensure intuitive and visually appealing designs. My
            goal is to make digital interactions seamless and enjoyable for
            users.
          </p>
        </div>

        <div className="career-info">
          <div className="career-flex">
            <h2
              ref={refs.h2_3}
              data-id="h2_3"
              className={`${visible["h2_3"] ? "slide-in" : ""}`}
            >
              Mobile App development
            </h2>
          </div>
          <p
            ref={refs.p_3}
            data-id="p_3"
            className={`${visible["p_3"] ? "slide-in" : ""}`}
          >
            I design and build mobile applications for iOS and Android
            platforms. I code, test, and debug apps to ensure they are
            functional and user-friendly. I also collaborate with designers and
            clients to bring their app ideas to life.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Career;
