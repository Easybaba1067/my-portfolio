import "../css-files/conversion.css";

const stats = [
  { value: "40+", label: "Projects shipped" },
  { value: "35+", label: "Industries served" },
  { value: "17", label: "Web & mobile platforms" },
  { value: "100%", label: "Responsive builds" },
];

const processSteps = [
  {
    title: "Discover",
    text: "We clarify your goals, audience, and must-have features before anything is built.",
  },
  {
    title: "Design",
    text: "You get a clear, mobile-first interface shaped around your customer journey.",
  },
  {
    title: "Build",
    text: "We develop, integrate, and test in short cycles so you see progress early.",
  },
  {
    title: "Launch",
    text: "We deploy, monitor, and hand over a product your team can actually run.",
  },
];

const packages = [
  {
    name: "Landing Page",
    tagline: "For a strong first impression",
    features: [
      "1-3 page responsive website",
      "Contact and WhatsApp integration",
      "Basic SEO setup",
      "Launch-ready in few days, not weeks",
    ],
  },
  {
    name: "Business Website",
    tagline: "For growing businesses",
    featured: true,
    features: [
      "Up to 8 pages or sections",
      "CMS or simple dashboard",
      "Payments or booking flow",
      "Analytics and SEO setup",
      "Priority support",
    ],
  },
  {
    name: "Custom Product",
    tagline: "For web and mobile apps",
    features: [
      "Web app or mobile app",
      "Authentication and database",
      "Third-party API integrations",
      "Scalable backend architecture",
      "Scoped per project",
    ],
  },
];

const faqs = [
  {
    question: "How long does a project take?",
    answer:
      "A landing page usually takes 1-2 days, a business website 1-2 weeks, and a custom app depends on scope. You get a clear timeline before work starts.",
  },
  {
    question: "How much will my project cost?",
    answer:
      "Every project is quoted based on scope, features, and timeline. Share your idea and you'll get a fixed quote with no surprise fees.",
  },
  {
    question: "Can you work with my existing website or code?",
    answer:
      "Yes. We can improve, redesign, or extend an existing product, and we'll tell you honestly if a rebuild is the better option.",
  },
  {
    question: "What happens after launch?",
    answer:
      "You get a handover, documentation, and optional ongoing support for updates, fixes, and new features as your business grows.",
  },
];

const Conversion = () => {
  return (
    <>
      <section className="conversion-stats" aria-label="Studio at a glance">
        <div className="conversion-stats-inner">
          {stats.map((stat) => (
            <div key={stat.label} className="stat">
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
        <p className="conversion-trust">
          Trusted by teams across fintech, logistics, education, hospitality,
          and retail.
        </p>
      </section>

      <section className="process section" id="process">
        <span className="eyebrow">How we work</span>
        <h2 className="section-title">A clear process, no guesswork</h2>
        <div className="process-grid">
          {processSteps.map((step, index) => (
            <article key={step.title} className="process-step">
              <span className="process-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="packages section" id="packages">
        <span className="eyebrow">Ways to work together</span>
        <h2 className="section-title">Pick a starting point</h2>
        <div className="packages-grid">
          {packages.map((item) => (
            <article
              key={item.name}
              className={`package-card ${item.featured ? "featured" : ""}`}
            >
              {item.featured && (
                <span className="package-badge">Most popular</span>
              )}
              <h3>{item.name}</h3>
              <p className="package-tagline">{item.tagline}</p>
              <ul>
                {item.features.map((feature) => (
                  <li key={feature}>
                    <i className="bi bi-check2" aria-hidden="true"></i>
                    {feature}
                  </li>
                ))}
              </ul>
              <a className="package-cta" href="#contact">
                Get a quote
                <i className="bi bi-arrow-right" aria-hidden="true"></i>
              </a>
            </article>
          ))}
        </div>
        <p className="packages-note">
          Not sure which fits? Tell us the problem and we'll recommend the
          simplest option that works.
        </p>
      </section>

      <section className="faq section" id="faq">
        <span className="eyebrow">Questions</span>
        <h2 className="section-title">Before you reach out</h2>
        <div className="faq-list">
          {faqs.map((faq) => (
            <details key={faq.question} className="faq-item">
              <summary>
                {faq.question}
                <i className="bi bi-plus-lg" aria-hidden="true"></i>
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
};

export default Conversion;
