import { ServicesPage, servicesMetadata } from "@/components/site/services-page";

export const metadata = servicesMetadata("id");

export default function Page() {
  return <ServicesPage lang="id" />;
}
