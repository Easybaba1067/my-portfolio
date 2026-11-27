import { useEffect, useMemo, useState } from "react";

const Profession = () => {
  const myStyle = {
    fontSize: "1.5rem",
    padding: "10px",
    color: "var(--brand-500)",
  };

  const [visible, setVisible] = useState({});
  const refs = useMemo(
    () => ({
      section: { current: null },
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

    if (refs.section.current) observer.observe(refs.section.current);

    return () => observer.disconnect();
  }, [refs.section]);
  return (
    <>
      <section
        ref={refs.section}
        data-id="section"
        className={`profession ${visible["section"] ? "slide-in" : ""}`}
      >
        <div className="headings">
          <h1>
            Personal summary
            <i className="bi bi-person-standing" style={myStyle}></i>
          </h1>
        </div>
        <div className="profession-wrap">
          <div className="Skills seperate">
            <h2>
              Skills
              <i className="bi bi-collection" style={myStyle}></i>
            </h2>
            <ul>
              <li>
                <i className="devicon-html5-plain colored" style={myStyle}></i>
                HTML
              </li>
              <li>
                <i className="devicon-css3-plain colored" style={myStyle}></i>
                CSS
              </li>
              <li>
                <i
                  className="devicon-javascript-plain colored"
                  style={myStyle}
                ></i>
                JavaScript
              </li>

              <li>
                <i
                  className="devicon-flutter-plain colored"
                  style={myStyle}
                ></i>
                Flutter and Dart
              </li>
              <li>
                <i className="devicon-react-plain colored" style={myStyle}></i>
                React js
              </li>
              <li>
                <i
                  className="devicon-mongodb-plain colored"
                  style={myStyle}
                ></i>
                MongoDB
              </li>
              <li>
                <i className="devicon-nodejs-plain colored" style={myStyle}></i>
                NodeJs
              </li>
              <li>
                <i className="devicon-github-plain colored" style={myStyle}></i>
                Git
              </li>
            </ul>
          </div>
          <div className="education seperate">
            <h2>
              Education
              <i className="bi bi-book" style={myStyle}></i>
            </h2>
            <ul>
              <li>
                <i className="bi bi-star-half" style={myStyle}></i>
                B.Sc Entrepreneurship, Ekiti State University
              </li>
              <li>
                <i className="bi bi-star-half" style={myStyle}></i>
                Udemy basic to advance front-end development
              </li>
              <li>
                <i className="bi bi-star-half" style={myStyle}></i>
                Udemy full-stack web development{" "}
              </li>
              <li>
                <i className="bi bi-star-half" style={myStyle}></i>
                Udemy Flutter App development
              </li>
              <li>
                <i className="bi bi-star-half" style={myStyle}></i>
                Zero to Mastery Python course
              </li>
              <li>
                <i className="bi bi-star-half" style={myStyle}></i>
                And more.
              </li>
            </ul>
          </div>

          <div className="hobby seperate">
            <h2>
              Hobbies
              <i className="bi bi-person-arms-up" style={myStyle}></i>
            </h2>
            <ul>
              <li>
                <i className="bi bi-music-note" style={myStyle}></i>
                Music
              </li>
              <li>
                <i className="bi bi-camera-reels" style={myStyle}></i>
                Movies
              </li>
            </ul>
          </div>
          <div className="language seperate">
            <h2>
              Languages
              <i className="bi bi-ear" style={myStyle}></i>
            </h2>
            <ul>
              <li>English</li>
              <li>Yoruba</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
};

export default Profession;
