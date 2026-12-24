import { CaseStudyPage, caseStudyMetadata } from "@/components/site/case-study-page";

export const metadata = caseStudyMetadata("en");

export default function Page() {
  return <CaseStudyPage lang="en" />;
}
