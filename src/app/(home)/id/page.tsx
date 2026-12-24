import { homeCopy } from "@/lib/home";
import { pageMetadata, paths } from "@/lib/paths";

export const metadata = pageMetadata({
  lang: "id",
  page: paths.home,
  title: homeCopy.id.metaTitle,
  absoluteTitle: true,
  description: homeCopy.id.metaDescription,
});

/** The content comes from the shared layout. */
export default function Page() {
  return null;
}
