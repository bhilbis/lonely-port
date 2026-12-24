import { LinksPage } from "@/components/connect/links-page";
import { linksMetadata } from "@/lib/links";

export const metadata = linksMetadata("id");

export default function Page() {
  return <LinksPage lang="id" />;
}
