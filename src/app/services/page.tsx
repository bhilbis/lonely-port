import { ServicesPage, servicesMetadata } from "@/components/site/services-page";

export const metadata = servicesMetadata("en");

export default function Page() {
  return <ServicesPage lang="en" />;
}
