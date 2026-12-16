import DeckProjects from "./DeckProjects";
import ServicePage from "../components/ServicePages";
import { services, serviceMetadata } from "../service-content";

const service = services.find(({ slug }) => slug === "custom-decks");
export const metadata = serviceMetadata(service);

export default function Page() {
  return <ServicePage service={service} projects={<DeckProjects />} />;
}
