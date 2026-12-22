import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PointerTrail from "@/components/PointerTrail";
import SectionContent from "@/components/SectionContent";
import SectionNav from "@/components/SectionNav";
import { chapters } from "@/data/content";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const chapter = chapters.find((item) => item.key === "skills");

export const metadata: Metadata = {
  title: "Skills — CHANG7AN",
  description: chapter?.detailIntro,
};

export default function SkillsPage() {
  if (!chapter) notFound();
  return (
    <div className="article-page section-page">
      <SectionNav section="skills" closeHref={`${basePath}/`} />
      <PointerTrail />
      <SectionContent chapter={chapter} />
    </div>
  );
}
