import ServicePage from "../components/ServicePages";
import { services, serviceMetadata } from "../service-content";

const service = services.find(({ slug }) => slug === "high-performance-carpentry");
export const metadata = serviceMetadata(service);

export default function Page() {
  return <ServicePage service={service} />;
}
