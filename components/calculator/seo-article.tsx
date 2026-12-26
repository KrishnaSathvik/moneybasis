import Link from "next/link";
import { GuideCard } from "@/components/brand/guide-card";
import { guideList } from "@/lib/guides/catalog";
import { CalculatorCard } from "@/components/brand/calculator-card";
import type { CalculatorDefinition } from "@/lib/calculators/catalog";
import { calculatorTerms } from "@/lib/calculators/page-copy";

export function CalculatorSeoArticle({
  calculator,
  related,
}: {
  calculator: CalculatorDefinition;
  related: CalculatorDefinition[];
}) {
  const terms = calculatorTerms[calculator.slug];
  return (
    <article className="calculator-education">
      {terms ? (
        <section>
          <h2>What the words mean</h2>
          <dl className={`mt-6 grid gap-5 sm:grid-cols-2 ${terms.length >= 4 ? "lg:grid-cols-4" : terms.length === 3 ? "lg:grid-cols-3" : ""}`}>
            {terms.map((item) => (
              <div key={item.term} className="border-t-2 border-primary/30 pt-4">
                <dt className="font-semibold">{item.term}</dt>
                <dd className="mt-2 text-sm leading-6 text-muted">{item.meaning}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}
      <section>
        <h2>Common questions</h2>
        <div className="accordion-stack mt-6">
          {calculator.faqs.map((x) => (
            <details key={x.question}>
              <summary>{x.question}</summary>
              <div>{x.answer}</div>
            </details>
          ))}
          <details id="assumptions">
            <summary>What does this calculator assume?</summary>
            <div>
              <ul className="list-disc space-y-2 pl-5">
                {calculator.assumptions.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <p className="mt-4">
                <Link className="font-medium text-foreground underline" href={`/how-it-works?calculator=${calculator.slug}`}>
                  See the math
                </Link>
              </p>
            </div>
          </details>
        </div>
      </section>
      <section>
        <h2>Learn more</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {guideList.filter(g => g.relatedCalculator === calculator.slug).map(g => <GuideCard key={g.slug} guide={g} />)}
        </div>
      </section>
      <section>
        <h2>Related calculators</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {related.slice(0, 3).map((x) => (
            <CalculatorCard key={x.slug} calculator={x} />
          ))}
        </div>
      </section>
    </article>
  );
}
