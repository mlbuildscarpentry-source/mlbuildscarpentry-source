import { services as servicePages } from "./service-content";
import "./simple-home.css";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";

import ContactForm from "./components/ContactForm";

const descriptions = {
 "renovations-additions":"Renovations, additions, garages and structural framing.",
 "siding-exterior":"Siding, exterior finishing, fences, railings and stairs.",
 "finish-carpentry-millwork":"Custom cabinetry, built-ins, feature walls and interior finishing.",
 "custom-decks":"Pressure-treated, cedar and composite decks, pergolas and privacy screens.",
 "high-performance-carpentry":"Air sealing, insulation and water management for year-round comfort."
};
const trustItems = [
  "Red Seal Carpenter",
  "Fully Insured",
  "Free Estimates",
  "Serving Ottawa & Surrounding Areas",
];

export default function Home() {
  return (
    <main className="simple-home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"WebSite","name":"MLBuilds Carpentry","alternateName":"ML Builds","url":"https://mlbuildscarpentry.ca/"}) }} />

      {/* HERO */}

      <section className="hero" id="home">

        <img
          src="/images/hero.jpg"
          alt="Finished wood slat partition beside an open kitchen"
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
            Carpentry for renovations, additions, decks and more. Serving Ottawa, Orléans, Clarence-Rockland and surrounding areas.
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
      </section>

      <section className="section section-light" id="services">
        <div className="section-heading"><h2>Our Services</h2><p>From structural framing to the finishing details.</p></div>
        <div className="simple-services">
          {servicePages.map(service => (
            <a className="simple-service" key={service.slug} href={"/"+service.slug}>
              <div className="simple-service-photo"><img src={service.thumbnailImage || service.image} alt={service.alt || service.name} style={{objectPosition:service.thumbnailFocus || service.focus || "center"}} loading="lazy" /></div>
              <div className="simple-service-copy"><h3>{service.name} <span aria-hidden="true">→</span></h3><p>{descriptions[service.slug]}</p>
                {(service.slug==="siding-exterior" || service.slug==="high-performance-carpentry") && <small>MLBuilds carpentry · GC: The Conscious Builder{service.slug==="siding-exterior"?" · Ground litter digitally removed.":""}</small>}
              </div>
            </a>
          ))}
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
            Real work, built with care.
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

      {/* OUR TEAM */}
      <section className="section team-section" id="team" aria-labelledby="team-heading">
        <div className="team-content">
          <div className="section-heading">
            <h2 id="team-heading">Our Team</h2>
            <p>Meet the people behind MLBuilds. Quality carpentry, a hands-on approach and a commitment to doing things right.</p>
          </div>
          <div className="team-grid">
            <article className="team-member">
              <img className="team-photo" src="/images/team-marcel.svg" alt="Marcel Lacasse" width="96" height="96" />
              <div>
                <h3>Marcel Lacasse, RSE</h3>
                <p className="team-role">Founder &amp; Red Seal Carpenter</p>
                <p>I started MLBuilds to build a company that takes pride in quality craftsmanship and doing things right. My background in custom home construction and residential renovations, including my experience with CADA Construction and The Conscious Builder, helped shape my approach to carpentry.</p>
                <p>With additional training in advanced building science and Net Zero Ready renovations, I'm passionate about creating homes that are comfortable, energy-efficient and built to last. I believe good communication, attention to detail and continuous improvement are just as important as the work itself.</p>
                <p>Outside of MLBuilds, I enjoy working out and staying active.</p>
              </div>
            </article>
            <article className="team-member">
              <img className="team-photo" src="/images/team-jacob.svg" alt="Jacob Johnson" width="96" height="96" />
              <div>
                <h3>Jacob Johnson</h3>
                <p className="team-role">Carpenter Apprentice</p>
                <p>Jacob is developing his skills through practical carpentry work and formal apprenticeship training, contributing to the quality and care that go into our projects.</p>
              </div>
            </article>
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
