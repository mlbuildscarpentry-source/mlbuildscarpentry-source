import { ServicePathways } from "./components/ServicePages";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import ContactForm from "./components/ContactForm";

const services = [
  {
    number: "01",
    title: "Renovations & Additions",
    text: "Interior and exterior renovations, addition framing and the finish work that ties it all together.",
  },
  {
    number: "02",
    title: "Garages & Framing",
    text: "Custom garages and structural carpentry for additions, renovations and new builds.",
  },
  {
    number: "03",
    title: "Custom Decks",
    text: "Pressure-treated, cedar and composite decks built to fit your home and yard.",
  },
  {
    number: "04",
    title: "Exterior Carpentry",
    text: "Siding, exterior trim, privacy screens, fences, railings and stairs.",
  },
  {
    number: "05",
    title: "Finish Carpentry & Custom Millwork",
    text: "Trim, built-ins, cabinetry, feature walls and custom interior details.",
  },
  {
    number: "06",
    title: "Pergolas & Outdoor Structures",
    text: "Custom carpentry for outdoor spaces, from shade structures to covered entries.",
  },
];

const trustItems = [
  "Red Seal Carpenter",
  "Fully Insured",
  "Free Estimates",
  "Serving Ottawa & Surrounding Areas",
];

export default function Home() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"WebSite","name":"MLBuilds Carpentry","alternateName":"ML Builds","url":"https://mlbuildscarpentry.ca/"}) }} />

      {/* HERO */}

      <section className="hero" id="home">

        <img
          src="/images/hero.jpg"
          alt="MLBUILDS Carpentry"
          className="hero-image"
        />

        <div className="hero-overlay"></div>

        <div className="hero-inner">

          <p className="eyebrow">
            RED SEAL CARPENTRY • OTTAWA & EASTERN ONTARIO
          </p>

          <h1>
            Ottawa Renovations & Additions
          </h1>

          <p className="hero-copy">
            From renovating your home to framing an addition or building a garage,
            MLBuilds brings hands-on Red Seal carpentry to Ottawa, Orléans,
            Clarence-Rockland and nearby communities.
          </p>

          <div className="hero-actions">

            <a
              href="#contact"
              className="button button-primary"
            >
              Get a Free Quote
            </a>

            <a
              href="#projects"
              className="button button-secondary"
            >
              View Our Work
            </a>

          </div>

        </div>

      </section>
        {/* TRUST STRIP */}

      <section className="trust-strip" aria-label="Why choose MLBUILDS">
        <div className="trust-grid" tabIndex={0} role="group" aria-label="Credentials and service area">
          {trustItems.map((item) => (
            <div className="trust-item" key={item}>
              <span className="trust-mark" aria-hidden="true" />
              <span>{item}</span>
            </div>
          ))}
        </div>
        <div className="trust-swipe" aria-hidden="true">
          Swipe to explore <span>↔</span>
        </div>
      </section>

      {/* SERVICES */}

      <section className="section section-light" id="services">

        <div className="section-heading">

          <p className="eyebrow cedar-text">
            Our Services
          </p>

          <h2>
            Quality carpentry for every stage of your project.
          </h2>

          <p>
            From structural work to the finishing details,
            MLBUILDS delivers practical, durable solutions
            with a clean professional result.
          </p>

        </div>

        <ServicePathways />

        <div className="services-grid">

          {services.map((service) => (

            <article
              className="service-card"
              key={service.title}
            >

              <span className="service-number">
                {service.number}
              </span>

              <h3>{service.title}</h3>

              <p>{service.text}</p>

            </article>

          ))}

        </div>

      </section>
      {/* ABOUT */}

      <section className="section about-section" id="about">

        <div className="about-grid">

          <div>

            <p className="eyebrow cedar-text">
              About MLBUILDS
            </p>

            <h2>
              Built with skill.
              <br />
              Made to last.
            </h2>

          </div>

          <div className="about-copy">

            <p>
              MLBuilds Inc. is a locally owned carpentry company. We care about the
              parts you see, like tidy trim and clean transitions, and the parts
              behind them, like solid framing and how water is kept out.
            </p>

            <p>
              We work with homeowners and general contractors across Ottawa and
              Eastern Ontario. Tell us what you’re planning and we’ll help
              you figure out the next step.
            </p>

            <a href="#contact" className="text-link">
              Discuss your project →
            </a>

          </div>

        </div>

      </section>

      {/* PROJECTS */}

      <section className="section projects-section" id="projects">

        <div className="projects-heading">

          <div>

            <p className="eyebrow cedar-text">
              Our Work
            </p>

            <h2>
              Featured Projects
            </h2>

          </div>

          <p>
            A closer look at the stairs, privacy screens and exterior details
            in our project gallery.
          </p>

        </div>

        <Gallery />

      </section>
      {/* TESTIMONIAL */}

      <section className="section testimonial-section" id="testimonial">

        <div className="testimonial-card">

          <div
            className="stars"
            aria-label="Five-star testimonial"
          >
            ★★★★★
          </div>

          <blockquote>
            "Marcel built our deck expansion and we are more than thrilled
            with the finished product. His attention to detail is
            remarkable! We highly recommend MLBUILDS for any projects.
            You will not be disappointed."
          </blockquote>

          <div className="testimonial-author">

            <strong>Dennis Britt</strong>

            <span>
              Deck Expansion • Ottawa, ON
            </span>

            <span className="verified-review">
              ✓ Verified Google Review
            </span>

          </div>

        </div>

      </section>
      {/* CONTACT */}

      <section className="section contact-section" id="contact">

        <div className="contact-grid">

          <div className="contact-intro">

            <p className="eyebrow cedar-text">
              Start Your Project
            </p>

            <h2>
              Tell us what you are planning.
            </h2>

            <p>
              Tell us where you’re building and what you have in mind.
              Leave an email or phone number and we’ll get in touch to
              discuss your project and next steps.
            </p>

            <div className="contact-details">

              <a href="tel:+18192092541">
                📞 819-209-2541
              </a>

              <a href="mailto:mlbuildscarpentry@gmail.com">
                ✉️ mlbuildscarpentry@gmail.com
              </a>

              <span>
                📍 Ottawa & Surrounding Areas
              </span>

              <span>
                ✔ Fully Insured
              </span>

              <span>
                ✔ Free Estimates
              </span>

            </div>

          </div>

          <ContactForm />

        </div>

      </section>

      <Footer />

    </main>
  );
}
