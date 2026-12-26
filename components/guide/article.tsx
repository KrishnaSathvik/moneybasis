import { GuideExhibit } from "@/components/brand/guide-exhibit";
import { GuideCalculatorCTA } from "@/components/guide/cta";
import { GuideHeader } from "@/components/guide/header";
import { GuideProgress } from "@/components/guide/progress";
import { GuideRelated } from "@/components/guide/related";
import { GuideSources } from "@/components/guide/sources";
import { GuideText } from "@/components/guide/text";
import { calculators } from "@/lib/calculators/catalog";
import type { GuideDefinition } from "@/lib/guides/catalog";

export function GuideArticle({ guide }: { guide: GuideDefinition }) {
  const calculator = calculators[guide.relatedCalculator];
  return (
    <div className="guide-page">
      <GuideProgress />
      <GuideHeader guide={guide} calculator={calculator} />
      <div className="guide-layout">
        <article className="guide-article">
          <aside className="guide-takeaway" aria-labelledby="guide-answer-label">
            <p id="guide-answer-label" className="guide-kicker">The short answer</p>
            <p>{guide.answer}</p>
          </aside>
          <div className="guide-body">
            {guide.sections.map((section) => (
              <section key={section.id} id={section.id} data-guide-section={section.id} className="guide-section">
                <h2>{section.heading}</h2>
                <GuideText>{section.body}</GuideText>
                {section.compare ? (
                  <div className="guide-comparison" data-count={section.compare.length}>
                    {section.compare.map((column) => (
                      <article key={column.title}>
                        <h3>{column.title}</h3>
                        <ul>
                          {column.points.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                      </article>
                    ))}
                  </div>
                ) : null}
                {section.figures ? (
                  <dl className="guide-metrics">
                    {section.figures.map((figure) => (
                      <div key={figure.label}>
                        <dt>{figure.label}</dt>
                        <dd>{figure.value}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
                {section.exhibit ? <GuideExhibit id={section.exhibit} /> : null}
              </section>
            ))}
          </div>
          <GuideCalculatorCTA guide={guide} calculator={calculator} />
          <GuideSources sourceIds={guide.sourceIds} />
        </article>
        <GuideRelated slugs={guide.relatedGuides} />
      </div>
    </div>
  );
}
