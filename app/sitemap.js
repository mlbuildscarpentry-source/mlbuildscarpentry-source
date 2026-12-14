import { services } from "./service-content";

export default function sitemap() {
  const origin = "https://mlbuildscarpentry.ca";
  return [{ url: origin + "/" }, ...services.map(({ slug }) => ({ url: origin + "/" + slug }))];
}
