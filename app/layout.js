import "./globals.css";
import "./approved-palette.css";
import Navbar from "./components/Navbar";
import MetaConsent from "./components/MetaConsent";

export const metadata = {
  ...(process.env.VERCEL_ENV === "preview" ? { robots: { index: false, follow: false } } : {}),
  metadataBase: new URL("https://mlbuildscarpentry.ca"),

  title: {
    default: "Ottawa Carpentry & Renovations | MLBuilds",
    template: "%s | MLBUILDS Carpentry",
  },

  description:
    "Red Seal carpenter serving Ottawa, Orléans and Clarence-Rockland. Structural framing, siding, finish carpentry, custom millwork and decks. Request a quote.",

  authors: [
    {
      name: "MLBUILDS Carpentry",
    },
  ],

  creator: "MLBUILDS Carpentry",

  publisher: "MLBUILDS Carpentry",

  alternates: {
    canonical: "/",
  },

  verification: {
    google: "HgxnCxDEBu1wLgAlhIl1kzQ0t2Ve0fRrqrAgyfCknMc",
  },

  openGraph: {
    title:
      "Ottawa Renovations & Additions | MLBuilds Carpentry",

    description:
      "Red Seal carpentry for renovations, addition framing, garages and decks across Ottawa and Eastern Ontario.",

    url: "https://mlbuildscarpentry.ca",

    siteName: "MLBUILDS Carpentry",

    locale: "en_CA",

    type: "website",

    images: [
      {
        url: "/images/hero.jpg",
        width: 1200,
        height: 630,
        alt: "MLBUILDS Carpentry",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "MLBUILDS Carpentry",

    description:
      "Built with skill. Made to last.",

    images: ["/images/hero.jpg"],
  },

  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({ children }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",

    name: "MLBUILDS Carpentry",

    image: "https://mlbuildscarpentry.ca/images/hero.jpg",

    logo: "https://mlbuildscarpentry.ca/icon.png",

    url: "https://mlbuildscarpentry.ca",

    telephone: "+1-819-209-2541",

    email: "mlbuildscarpentry@gmail.com",

    priceRange: "$$",

    description:
      "MLBUILDS Carpentry specializes in custom decks, garages, framing, renovations, fences, pergolas, siding, exterior carpentry, finish carpentry and custom millwork throughout Ottawa and surrounding areas.",

    slogan: "Built with skill. Made to last.",

    address: {
      "@type": "PostalAddress",
      addressLocality: "Ottawa",
      addressRegion: "Ontario",
      addressCountry: "Canada",
    },

    areaServed: [
      "Ottawa",
      "Orleans",
      "Clarence-Rockland",
      "Russell",
      "Embrun",
      "Limoges",
      "Casselman",
      "Greely",
      "Cumberland",
      "Kanata",
      "Nepean",
      "Stittsville",
    ],

    sameAs: [
      "https://www.facebook.com/profile.php?id=61572682347568",
      "https://www.instagram.com/mlbuildscarpentry",
      "https://g.page/r/CTPxY7iRNEeREBM/review",
    ],
  };

  return (
    <html lang="en-CA">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema),
          }}
        />

        <Navbar />

        {children}
        <MetaConsent />
      </body>
    </html>
  );
}
