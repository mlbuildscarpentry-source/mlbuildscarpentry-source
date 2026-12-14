import ServicePage from "../components/ServicePages";
import { services, serviceMetadata } from "../service-content";

const service = {
  ...services[0],
  image: "/images/projects/mlbuilds-interior-framing.webp",
  alt: "Interior renovation in progress with exposed wood joists supported by a flush beam",
  caption: "Interior framing by MLBuilds.",
  gallery: [
    {
      image: "/images/projects/mlbuilds-flush-beam-detail.webp",
      alt: "Close-up of metal joist hangers where wood joists meet a flush beam",
      caption: "Flush beam and joist hanger detail from the same project.",
    },
  ],
};
export const metadata = serviceMetadata(service);

export default function Page() {
  return <ServicePage service={service} />;
}
