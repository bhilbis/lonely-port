import { homeCopy } from "@/lib/home";
import { pageMetadata, paths } from "@/lib/paths";

export const metadata = pageMetadata({
  lang: "en",
  page: paths.home,
  title: homeCopy.en.metaTitle,
  absoluteTitle: true,
  description: homeCopy.en.metaDescription,
});

/** The content comes from the shared layout. */
export default function Page() {
  return null;
}
