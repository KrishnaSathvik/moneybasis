import Link from "next/link";
import { calculators, type CalculatorDefinition } from "@/lib/calculators/catalog";
import type { GuideDefinition } from "@/lib/guides/catalog";
import { encodeSharePayload } from "@/lib/persistence";

/** Opens the calculator with the guide's example already filled in. */
export function GuideCalculatorCTA({ guide, calculator }: { guide: GuideDefinition; calculator: CalculatorDefinition }) {
  return (
    <section id="try-it" className="guide-cta" data-guide-section="try-it">
      <h2>Try it with your numbers</h2>
      <p>We’ll fill in the example from this page. Change any number to see what happens.</p>
      <Link href={`${calculator.href}?share=${encodeSharePayload(guide.tryIt)}`} rel="nofollow" prefetch={false} className="guide-cta-button">
        Open the {calculator.name}
      </Link>
      {guide.otherCalculators.length ? (
        <p className="guide-cta-related">
          Also useful:{" "}
          {guide.otherCalculators.map((slug, index) => (
            <span key={slug}>
              {index > 0 ? ", " : ""}
              <Link href={calculators[slug].href}>{calculators[slug].shortName}</Link>
            </span>
          ))}
        </p>
      ) : null}
    </section>
  );
}
