import type { Chapter } from "@/data/content";
import PhotographyMasonry from "./PhotographyMasonry";
import SkillsCatalog from "./SkillsCatalog";

export default function SectionContent({ chapter }: { chapter: Chapter }) {
  return (
    <div className="detail-shell">
      <div className="section-intro">
        <p className="section-eyebrow">{chapter.detailEyebrow}</p>
        <h1 className="section-title">{chapter.heading}</h1>
        <p className="section-copy">{chapter.detailIntro}</p>
      </div>
      <div className="section-body">
        {chapter.key === "photography" ? (
          <PhotographyMasonry />
        ) : chapter.key === "skills" ? (
          <SkillsCatalog chapter={chapter} />
        ) : (
          <div className="detail-grid">
            {chapter.details.map(([meta, title, description, href, hero]) =>
              href ? (
                <a className="detail-item detail-item-link" href={href} target="_blank" rel="noreferrer" key={meta}>
                  <span className="detail-item-arrow" aria-hidden="true">↗</span>
                  <span className="detail-item-copy">
                    <small>{meta}</small>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </span>
                  {hero && (
                    <span className="detail-item-visual">
                      <img src={hero} alt={`${title} 项目插画`} loading="lazy" decoding="async" />
                    </span>
                  )}
                </a>
              ) : (
                <article className="detail-item" key={meta}>
                  <small>{meta}</small>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ),
            )}
          </div>
        )}
      </div>
    </div>
  );
}
