import { PageHero } from "@/components/layout/page-hero";
import type { Metadata } from "next";
import Link from "next/link";
import { CalculatorCard } from "@/components/brand/calculator-card";
import { HeroIllustration } from "@/components/brand/hero-illustration";
import { JsonLd } from "@/components/seo/json-ld";
import { calculatorCategories, calculatorList, calculators } from "@/lib/calculators/catalog";
import { webApplicationJsonLd } from "@/lib/seo";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/lib/site";
import { GuideCard } from "@/components/brand/guide-card";
import { guideList } from "@/lib/guides/catalog";

export const metadata: Metadata = {
  title: { absolute: SITE_TITLE },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: "/",
  },
};

const featuredGuides = ["credit-card-minimum-payments", "gross-vs-net-pay", "50-30-20-budget"];

export default function HomePage() {
  return (
    <div className="site-container pb-16">
      <JsonLd data={webApplicationJsonLd()} />
      <PageHero
        eyebrow="Free money calculators"
        title="Understand the numbers behind your money."
        description="Free calculators for your home, your pay, your savings and your debt. Type in your numbers and see the answer right away."
        illustration={<HeroIllustration />}
      />
      <section id="tools" className="home-section scroll-mt-24" aria-labelledby="tools-title">
        <h2 id="tools-title" className="section-title">All {calculatorList.length} calculators</h2>
        <div className="tools-grid tools-grid-home">
          {calculatorCategories.flatMap((category) => category.slugs).map((slug) => (
            <CalculatorCard key={slug} calculator={calculators[slug]} />
          ))}
        </div>
      </section>

      <section className="home-section" aria-labelledby="learn-title">
        <h2 id="learn-title" className="section-title">Guides</h2>
        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredGuides
            .map((slug) => guideList.find((guide) => guide.slug === slug))
            .filter((guide) => guide !== undefined)
            .map((guide) => (
              <GuideCard key={guide.slug} guide={guide} />
            ))}
        </div>
        <Link href="/guides" className="mt-7 inline-block font-semibold text-foreground">
          View all guides <span aria-hidden="true">→</span>
        </Link>
      </section>
    </div>
  );
}
