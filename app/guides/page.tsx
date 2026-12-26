import { PageHero } from "@/components/layout/page-hero";
import { InformationIllustration } from "@/components/brand/information-illustration";
import type { Metadata } from "next";
import { GuideCard } from "@/components/brand/guide-card";
import { guideList, guideCategories } from "@/lib/guides/catalog";
export const metadata: Metadata = {
  title: "Money Guides — Mortgages, Saving, Debt and Pay",
  description:
    "Short, plain answers about mortgages, saving, retirement, your paycheck and debt. Each one has an example and a free calculator.",
  alternates: { canonical: "/guides" },
};
const topicLabels: Record<(typeof guideCategories)[number], string> = {
  "Home & Mortgage": "Home",
  "Saving & Investing": "Saving",
  Retirement: "Retirement",
  "Income & Budgeting": "Income",
  Debt: "Debt",
  "Financial Basics": "Basics",
};
const topicId = (category: string) => category.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-");

export default function GuidesPage() {
  const groups = guideCategories.map((cat) => ({ cat, guides: guideList.filter((guide) => guide.category === cat) }));
  return (
    <div className="site-container pb-16">
      <PageHero eyebrow="Guides" title="Short answers to money questions." description="Each guide starts with the answer, then shows an example you can try with your own numbers." illustration={<InformationIllustration topic="guides" />} />
      <nav aria-label="Guide topics" className="mt-2">
        <ul className="flex flex-wrap gap-2">
          {groups.map(({ cat, guides }) => (
            <li key={cat}>
              <a href={`#${topicId(cat)}`} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-medium transition hover:border-foreground/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground">
                {topicLabels[cat]}
                <span className="text-muted tabular-nums">{guides.length}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mt-10 space-y-14">
        {groups.map(({ cat, guides }) => (
          <section key={cat} id={topicId(cat)} aria-labelledby={`${topicId(cat)}-title`} className="scroll-mt-24">
            <h2 id={`${topicId(cat)}-title`} className="section-title">{cat}</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {guides.map((g) => (
                <GuideCard key={g.slug} guide={g} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
