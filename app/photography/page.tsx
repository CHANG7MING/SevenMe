import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PointerTrail from "@/components/PointerTrail";
import SectionContent from "@/components/SectionContent";
import SectionNav from "@/components/SectionNav";
import { chapters } from "@/data/content";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const chapter = chapters.find((item) => item.key === "photography");

export const metadata: Metadata = {
  title: "摄影 — CHANG7AN",
  description: chapter?.detailIntro,
};

export default function PhotographyPage() {
  if (!chapter) notFound();
  return (
    <div className="article-page section-page">
      <SectionNav section="photography" closeHref={`${basePath}/`} />
      <PointerTrail />
      <SectionContent chapter={chapter} />
    </div>
  );
}
