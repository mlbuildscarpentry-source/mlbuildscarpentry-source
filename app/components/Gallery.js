const projects = [
  {
    image: "/images/projects/home-deck-upright.webp",
    title: "Backyard deck with wide stairs",
    alt: "Wood deck with wide steps between two levels",
    detail: "Wide steps connect the two deck levels and leave room to move between them.",
    focus: "center 73%",
  },
  {
    image: "/images/IMG_4370.JPG",
    title: "Custom deck privacy screen",
    alt: "Wood privacy screen with diagonal boards, mounted beside deck stairs",
    detail: "Diagonal boards add privacy beside the stair landing and give the screen a finished look.",
  },
  {
    image: "/images/projects/home-canopy-upright.webp",
    title: "Timber entry canopy",
    alt: "Curved wood canopy above an exterior door, topped with green roofing",
    detail: "The curved wood finish follows the shape of the canopy above the doorway.",
    focus: "center 39%",
  },
  {
    image: "/images/hero.jpg",
    title: "Slatted partition and interior finishes",
    alt: "Wood slat partition next to an open kitchen",
    detail: "A wood slat partition separates the rooms without blocking light or the view into the kitchen.",
  },
];

export default function Gallery() {
  return (
    <div className="gallery-grid">
      {projects.map(({ image, title, alt, detail, focus }) => (
        <figure className="project-card" key={image}>
          <div className="project-image-wrap">
            <img
              src={image}
              alt={alt}
              loading="lazy"
              style={focus ? { objectPosition: focus } : undefined}
            />
          </div>
          <figcaption className="project-caption">
            <h3>{title}</h3>
            <p>{detail}</p>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
