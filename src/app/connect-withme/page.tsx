import { LinksPage } from "@/components/connect/links-page";
import { linksMetadata } from "@/lib/links";

export const metadata = linksMetadata("en");

export default function Page() {
  return <LinksPage lang="en" />;
}
