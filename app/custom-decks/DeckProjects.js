import Image from "next/image";
import styles from "./DeckProjects.module.css";

const projects = [
  {
    id: "nepean-backyard-deck",
    title: "Backyard deck in Nepean",
    description: "A pressure-treated wood backyard deck with black balusters, stairs down to the patio and lighting built into the steps. The evening view shows how the lighting picks out the stair and deck edges.",
    photos: [
      ["/images/deck-projects/nepean-deck.webp", "Wide view of a backyard wood deck with black balusters", "The finished deck from the yard."],
      ["/images/deck-projects/nepean-stairs.webp", "Wood deck stairs with round lights fitted into the risers", "Integrated lighting in the stair risers."],
      ["/images/projects/deck-evening.webp", "The Nepean backyard deck with its lighting on after dark", "The same deck after dark."],
    ],
  },
  {
    id: "backyard-deck-expansion",
    title: "Backyard deck expansion with pyramid stairs",
    description: "Wide pyramid stairs connect the upper deck to the expanded lower level beside the pool and hot tub. A herringbone privacy fence gives the upper deck more separation from the neighbouring yard.",
    photos: [
      ["/images/deck-projects/deck-expansion-pyramid-stairs.webp", "Wide wooden pyramid stairs linking the upper and lower decks", "Pyramid stairs connect the two levels.", "center 62%"],
      ["/images/deck-projects/deck-expansion-herringbone-fence.webp", "Wood privacy fence with alternating diagonal boards in a herringbone pattern", "Custom herringbone privacy fence."],
      ["/images/deck-projects/deck-expansion-poolside.webp", "Lower wood deck alongside a hot tub and above-ground pool", "The lower deck beside the pool and hot tub."],
    ],
    review: "Marcel built our deck expansion and we are more than thrilled with the finished product. His attention to detail is remarkable!",
  },
];

export default function DeckProjects() {
  return (
    <section className={styles.projects} id="deck-projects" aria-labelledby="deck-projects-title">
      <p className="ml-kicker">Our work</p>
      <h2 id="deck-projects-title">Finished deck projects</h2>
      {projects.map((project) => (
        <article className={styles.project} key={project.id} aria-labelledby={project.id}>
          <h3 id={project.id}>{project.title}</h3>
          <p className={styles.description}>{project.description}</p>
          <div className={styles.photos}>
            {project.photos.map(([src, alt, caption, focus]) => (
              <figure className={styles.figure} key={src}>
                <div className={styles.image}>
                  <Image src={src} alt={alt} fill sizes="(max-width: 760px) 90vw, 30vw" style={{objectFit:"cover", objectPosition:focus || "center"}} />
                </div>
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </div>
          {project.review && (
            <blockquote className={styles.review}>
              <span aria-label="5 out of 5 stars">★★★★★</span>
              <p>“{project.review}”</p>
              <cite>Dennis B. · Google review excerpt</cite>
            </blockquote>
          )}
        </article>
      ))}
    </section>
  );
}
