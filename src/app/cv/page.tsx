import { getCVContent } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { CVClient } from "./cv-client";

export const metadata = pageMetadata({
  title: "Curriculum Vitae",
  description:
    "Curriculum Vitae of Crescenzo De Palma — ML Engineer, Data Scientist, Algorithm Engineer.",
  path: "/cv/",
});

export default async function CVPage() {
  const cvEn = await getCVContent("en");
  const cvIt = await getCVContent("it");

  return <CVClient cvEn={cvEn} cvIt={cvIt} />;
}
