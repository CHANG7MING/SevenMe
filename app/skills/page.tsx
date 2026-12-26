import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PointerTrail from "@/components/PointerTrail";
import SectionContent from "@/components/SectionContent";
import SectionNav from "@/components/SectionNav";
import { chapters } from "@/data/content";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const chapter = chapters.find((item) => item.key === "skills");
const canonicalUrl = `${SITE_URL}/skills/`;

export const metadata: Metadata = {
  title: `Skills — ${SITE_NAME}`,
  description: chapter?.detailIntro,
  alternates: { canonical: canonicalUrl },
  openGraph: {
    type: "website",
    locale: "zh_CN",
    siteName: SITE_NAME,
    title: `Skills — ${SITE_NAME}`,
    description: chapter?.detailIntro,
    url: canonicalUrl,
    images: [{ url: DEFAULT_OG_IMAGE, alt: `Skills — ${SITE_NAME}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Skills — ${SITE_NAME}`,
    description: chapter?.detailIntro,
    images: [DEFAULT_OG_IMAGE],
  },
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
