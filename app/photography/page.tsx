import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PointerTrail from "@/components/PointerTrail";
import SectionContent from "@/components/SectionContent";
import SectionNav from "@/components/SectionNav";
import { chapters } from "@/data/content";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const chapter = chapters.find((item) => item.key === "photography");
const canonicalUrl = `${SITE_URL}/photography/`;

export const metadata: Metadata = {
  title: `摄影 — ${SITE_NAME}`,
  description: chapter?.detailIntro,
  alternates: {
    canonical: canonicalUrl,
    languages: { "zh-CN": canonicalUrl, "x-default": canonicalUrl },
  },
  openGraph: {
    type: "website",
    locale: "zh_CN",
    siteName: SITE_NAME,
    title: `摄影 — ${SITE_NAME}`,
    description: chapter?.detailIntro,
    url: canonicalUrl,
    images: [{ url: DEFAULT_OG_IMAGE, alt: `摄影 — ${SITE_NAME}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `摄影 — ${SITE_NAME}`,
    description: chapter?.detailIntro,
    images: [DEFAULT_OG_IMAGE],
  },
};

const photographyJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${canonicalUrl}#collection`,
  name: `摄影 — ${SITE_NAME}`,
  description: chapter?.detailIntro,
  url: canonicalUrl,
  inLanguage: "zh-CN",
  isPartOf: { "@id": `${SITE_URL}/#website` },
  author: { "@id": `${SITE_URL}/#person` },
};

export default function PhotographyPage() {
  if (!chapter) notFound();
  return (
    <div className="article-page section-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(photographyJsonLd) }}
      />
      <SectionNav section="photography" closeHref={`${basePath}/`} />
      <PointerTrail />
      <SectionContent chapter={chapter} />
    </div>
  );
}
