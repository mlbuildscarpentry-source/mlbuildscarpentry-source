export const services = [
  {
    slug: "renovations-additions",
    name: "Renovations & Additions",
    title: "Renovations & Additions in Ottawa",
    lede: "From framing an addition to finishing a room you’ll use every day, we help homeowners make more of the space they have.",
    description: "Red Seal carpentry for renovations and additions in Ottawa, Orléans and Clarence-Rockland. Tell MLBuilds what you’re planning and request a free quote.",
    number: "01",
    caption: "Illustration, not a project photo.",
    work: [
      ["Home renovations", "Update a room or rework a layout, with careful carpentry around the parts of the house you’re keeping."],
      ["Addition framing", "Structural carpentry for new space, including the transitions between the addition and the existing house."],
      ["Finish work", "Trim, wall details and other finish carpentry to tie the new work into your home."],
    ],
    brief: "Tell us which part of the house you want to change. A few photos, a rough sketch or plans if you have them, and your preferred timing are a good start.",
  },
  {
    slug: "siding-exterior",
    name: "Siding & Exterior",
    title: "Siding & Exterior Carpentry in Ottawa",
    lede: "Siding, trim and exterior carpentry with special attention to the spots where materials meet: windows, corners and transitions.",
    description: "Siding, exterior trim and exterior carpentry in Ottawa, Orléans and Clarence-Rockland. Request a free quote from MLBuilds.",
    number: "02",
    image: "/images/projects/tedder-siding-window-privacy.webp",
    alt: "Horizontal Cape Cod siding and wood trim around a black window with the glass blurred for privacy",
    caption: "Cape Cod siding and exterior trim by MLBuilds. General contractor: The Conscious Builder. Window glass blurred for privacy.",
    focus: "center 51%",
    gallery: [
      { image: "/images/IMG_6562.JPG", alt: "Curved timber canopy over an exterior door", caption: "Exterior carpentry detail: a curved timber canopy over a finished entry." },
    ],
    work: [
      ["Siding installation & replacement", "New siding and siding upgrades. We can talk through the scope, material and existing conditions before pricing."],
      ["Exterior trim & details", "Window and door trim, corners and clean transitions between materials. We pay attention to how those details shed water."],
      ["Exterior carpentry", "Entry canopies, privacy screens and other carpentry that fits the house and works outdoors."],
    ],
    brief: "Send a wide photo of each side you want worked on, a close-up of any problem areas and the type of siding you’re considering, if you know it.",
  },
  {
    slug: "finish-carpentry-millwork",
    name: "Finish Carpentry & Custom Millwork",
    title: "Finish Carpentry & Custom Millwork in Ottawa",
    lede: "Built-ins, cabinetry and trim made to fit your space, with a close eye on the details you see and touch every day.",
    description: "Custom built-ins, cabinetry, trim and finish carpentry in Ottawa, Orléans and Clarence-Rockland. Request a free quote from MLBuilds.",
    number: "03",
    image: "/images/hero.jpg",
    alt: "Close view of the wood slat divider and surrounding interior finishes",
    caption: "Interior finish detail: the spacing and alignment of a wood slat divider.",
    focus: "30% 48%",
    work: [
      ["Built-ins & cabinetry", "Storage, shelving and cabinetry planned around the room and how you use it."],
      ["Trim & interior finishing", "Baseboards, casings, mouldings and clean transitions where new work meets existing finishes."],
      ["Custom millwork", "One-off pieces and wood details for spaces where an off-the-shelf fit won’t work."],
    ],
    brief: "Send a photo of the space, rough dimensions and one or two examples of the look you’re after. Let us know what the piece needs to do and when you need it.",
  },
  {
    slug: "custom-decks",
    name: "Custom Decks",
    title: "Custom Decks in Ottawa",
    lede: "A new deck or a better layout for the one you have. We build outdoor spaces that fit your home and how you use your yard.",
    description: "Custom decks, deck rebuilds, railings and stairs in Ottawa, Orléans and Clarence-Rockland. Request a free quote from MLBuilds.",
    number: "04",
    image: "/images/projects/deck-stairs.webp",
    alt: "Finished wood deck stairs with lights set into the risers and black metal balusters",
    caption: "Finished deck stairs with integrated step lighting.",
    focus: "center 69%",
    work: [
      ["New decks & expansions", "A layout that suits how you actually use the yard, with room for seating, cooking and a comfortable path to the stairs."],
      ["Deck rebuilds", "If your deck needs more than new boards, we can take a look and talk through what can stay and what needs replacing."],
      ["Stairs, railings & privacy screens", "Details that make the deck feel finished and work better day to day."],
    ],
    gallery: [
      { image: "/images/projects/deck-daylight.webp", alt: "Finished deck with seating and wood railings in daylight", caption: "Daylight view of the finished deck." },
      { image: "/images/projects/deck-evening.webp", alt: "Finished deck after dark with low lights along the railing", caption: "Evening view with the deck lighting on." },
      { image: "/images/IMG_4370.JPG", alt: "Wood deck stairs beside a diagonal-board privacy screen", caption: "A diagonal-board privacy screen beside a deck stair landing." },
    ],
    brief: "Send a wide photo of your yard or existing deck, rough dimensions and your town. If you have a material or layout in mind, send that too.",
  },
];

export function serviceMetadata(service) {
  const url = "/" + service.slug;
  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: url },
    openGraph: {
      title: service.title + " | MLBuilds",
      description: service.description,
      url,
      type: "website",
      locale: "en_CA",
      siteName: "MLBuilds Carpentry",
      images: [{ url: service.image || "/icon.png", alt: service.alt || "MLBuilds Carpentry" }],
    },
    twitter: {
      card: "summary_large_image",
      title: service.title + " | MLBuilds",
      description: service.description,
      images: [service.image || "/icon.png"],
    },
  };
}
