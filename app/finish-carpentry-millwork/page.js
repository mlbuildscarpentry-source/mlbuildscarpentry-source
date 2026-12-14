import ServicePage from "../components/ServicePages";
import { services, serviceMetadata } from "../service-content";

const service = services[2];
export const metadata = serviceMetadata(service);

export default function Page() {
  return <ServicePage service={service} />;
}
