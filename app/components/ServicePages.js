import QuoteLink from "./QuoteLink";
import Image from "next/image";
import Footer from "./Footer";
import { services } from "../service-content";

function SiteArrow({ down = false }) {
  return <svg aria-hidden="true" focusable="false" className="ml-site-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    {down ? <path d="M12 5v14m-5-5 5 5 5-5" /> : <path d="M5 12h14m-5-5 5 5-5 5" />}
  </svg>;
}

function FramingIllustration() {
  return (
    <svg className="ml-framing" viewBox="0 0 600 380" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="ml-drafting-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path fill="none" stroke="#827269" strokeOpacity=".25" d="M20 0H0V20" />
        </pattern>
      </defs>
      <path fill="#2d2724" d="M0 0h600v380H0z" />
      <path fill="url(#ml-drafting-grid)" d="M0 0h600v380H0z" />
      <g fill="none" stroke="#d8ae8c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M110 310V172L286 72l122 69v169H110zm176-238v104l122-35m-122 35v134m122 0h82V203l-82-62M75 310h450M114 171l172 5" />
        <path strokeOpacity=".48" d="M140 310V172m38 138V173m38 137V174m37 136V175m67 135V167m34 143V157m29 153V149m59 161V170m23 140V188M99 337h319m-306-14v27m296-27v27" />
      </g>
    </svg>
  );
}

export function ServicePathways() {
  return (
    <div className="ml-pathways">
      {services.map((service) => (
        <a className="ml-pathway" key={service.slug} href={"/" + service.slug}>
          <div className="ml-pathway-img">
            {service.image ? <Image src={service.thumbnailImage || service.image} alt="" fill sizes="(max-width: 760px) 92vw, 32vw"
              style={{objectFit:"cover",objectPosition:service.thumbnailFocus || service.focus || "center"}} /> : <FramingIllustration />}
          </div>
          <div className="ml-pathway-label">
            <span>{service.number}</span>
            <strong>{service.name}</strong>
            <SiteArrow />
          </div>
        </a>
      ))}
    </div>
  );
}

export default function ServicePage({ service, projects }) {
  return (
    <>
      <main className="ml-service" id="home">
        <section className="ml-service-hero">
          <div className="ml-service-wrap ml-service-split">
            <div>
              <nav aria-label="Breadcrumb" className="ml-crumb">
                <a href="/">Home</a><span aria-hidden="true">/</span><a href="/#services">Services</a>
              </nav>
              <p className="ml-kicker">{service.heroKicker || "MLBuilds Inc. / Red Seal Carpentry"}</p>
              <h1>{service.title}</h1>
              <p className="ml-service-lede">{service.lede}</p>
              <div className="ml-service-actions">
                <QuoteLink className="ml-quote">Request a free quote <SiteArrow /></QuoteLink>
                <a className="ml-inline" href={projects ? "#deck-projects" : service.galleryHeading ? "#service-gallery" : service.image ? "#work" : "#scope"}>{service.image ? "See the work" : "Explore the services"} <SiteArrow down /></a>
              </div>
              <p className="ml-service-region">Ottawa · Orléans · Clarence-Rockland</p>
            </div>
            <figure className="ml-work" id="work">
              <div className="ml-hero-image">
                {service.image ? <Image src={service.image} alt={service.alt} fill priority sizes="(max-width: 850px) 92vw, 48vw"
                  style={{objectFit:"cover", objectPosition:service.focus || "center", transform:service.heroTransform}} /> : <FramingIllustration />}
              </div>
              <figcaption>{service.caption}</figcaption>
            </figure>
          </div>
        </section>
        <section className="ml-service-wrap ml-scope" id="scope">
          <p className="ml-kicker">Services / {service.number}</p>
          <h2>{service.scopeHeading || "What we can help with"}</h2>
          <div className="ml-work-grid">
            {service.work.map(([title, detail], index) => (
              <article key={title}>
                <span className="ml-kicker">0{index + 1}</span>
                <h3>{title}</h3><p>{detail}</p>
              </article>
            ))}
          </div>
          {projects || (service.gallery?.length > 0 && (
            <section className="ml-service-gallery" aria-labelledby="service-gallery">
              <p className="ml-kicker">Project details</p>
              <h2 id="service-gallery">{service.galleryHeading || "A closer look"}</h2>
              {service.galleryIntro && <p>{service.galleryIntro}</p>}
              <div className="ml-service-gallery-grid">
                {service.gallery.map((photo) => (
                  <figure className="ml-gallery-photo" key={photo.image}>
                    <div className="ml-gallery-img">
                      <Image src={photo.image} alt={photo.alt} fill sizes="(max-width: 760px) 90vw, 42vw" style={{objectFit:"cover", objectPosition:photo.focus || "center"}} />
                    </div>
                    <figcaption>{photo.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          ))}
          {service.additionalProject && (
            <section className="ml-service-gallery" aria-labelledby="ml-additional-project">
              <p className="ml-kicker">{service.additionalProject.label}</p>
              <h2 id="ml-additional-project">{service.additionalProject.title}</h2>
              <div className="ml-service-gallery-grid">
                <figure className="ml-gallery-photo">
                  <div className="ml-gallery-img">
                    <Image src={service.additionalProject.image} alt={service.additionalProject.alt} fill
                      sizes="(max-width: 760px) 90vw, 70vw" style={{objectFit:"cover",objectPosition:"center 53%"}} />
                  </div>
                  <figcaption>{service.additionalProject.caption}</figcaption>
                </figure>
              </div>
              <p className="ml-interior-detail">{service.additionalProject.detail}</p>
              {service.additionalProject.details?.length > 0 && (
                <div className="ml-service-gallery-grid">
                  {service.additionalProject.details.map((photo) => (
                    <figure className="ml-gallery-photo" key={photo.image}>
                      <div className="ml-gallery-img">
                        <Image src={photo.image} alt={photo.alt} fill sizes="(max-width: 760px) 90vw, 42vw"
                          style={{objectFit:"cover", objectPosition:photo.focus || "center"}} />
                      </div>
                      <figcaption>{photo.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </section>
          )}
          <div className="ml-service-cta">
            <div><h2>Tell us what you’re planning.</h2><p>{service.brief}</p></div>
            <QuoteLink className="ml-quote">Request a free quote <SiteArrow /></QuoteLink>
          </div>
          <nav className="ml-related" aria-labelledby="ml-related-title">
            <h2 id="ml-related-title">Explore more of our work</h2>
            <div className="ml-related-grid">
              {services.filter((other) => other.slug !== service.slug).map((other) => (
                <a key={other.slug} href={"/" + other.slug}>
                  <span>{other.name}</span><span className="ml-related-icon"><SiteArrow /></span>
                </a>
              ))}
              <a href="/#projects"><span>View project gallery</span><span className="ml-related-icon"><SiteArrow /></span></a>
            </div>
          </nav>
        </section>
      </main>
      <Footer />
    </>
  );
}
