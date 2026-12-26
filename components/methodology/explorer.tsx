"use client";
import { PageHero } from "@/components/layout/page-hero";
import { InformationIllustration } from "@/components/brand/information-illustration";
import { useState } from "react";
import Link from "next/link";
import { type CalculatorSlug, calculatorList } from "@/lib/calculators/catalog";
export function MethodologyExplorer({ initialSlug = "mortgage" }: { initialSlug?: CalculatorSlug }) {
  const [slug, setSlug] = useState(initialSlug);
  const c = calculatorList.find((x) => x.slug === slug)!;
  return (
    <div className="how-it-works site-container pb-16">
      <PageHero eyebrow="How it works" title="How we work out your results" description="Pick a calculator to see the math behind it. Everything runs in your browser, so your numbers stay on your device." illustration={<InformationIllustration topic="how-it-works" />} />
      <div className="explanation-layout">
      <nav aria-label="Calculators" className="explanation-nav">
        {calculatorList.map(item => <button key={item.slug} type="button"
          aria-pressed={slug === item.slug} aria-controls="methodology-panel"
          onClick={() => setSlug(item.slug)}>{item.shortName}</button>)}
      </nav>
      <div className="explanation-select">
        <label htmlFor="explanation-calculator" className="mb-2 block text-sm font-medium">Choose a calculator</label>
        <select id="explanation-calculator" value={slug} onChange={event => setSlug(event.target.value as CalculatorSlug)} aria-controls="methodology-panel" className="h-12 w-full rounded-xl border border-border bg-card px-4 text-base focus:outline-2 focus:outline-primary">
          {calculatorList.map(item => <option key={item.slug} value={item.slug}>{item.shortName}</option>)}
        </select>
      </div>
      <article id="methodology-panel" aria-labelledby="explanation-title" className="explanation-panel">
        <div className="detail-content">
        <h2 id="explanation-title" aria-live="polite" className="section-title">{c.name}</h2>
        <p className="mt-3 max-w-3xl leading-7 text-muted">{c.subtitle}</p>
        <h3 className="mt-7 font-semibold">The math</h3>
        <pre className="my-4 whitespace-pre-wrap break-words rounded-xl bg-surface p-5 text-sm">
          {c.formula}
        </pre>
        <p className="leading-7 text-muted">{c.formulaNote}</p>
        <h3 className="mt-7 font-semibold">Good to know</h3>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-muted">{c.assumptions.map(item => <li key={item}>{item}</li>)}</ul>
        <h3 className="mt-7 font-semibold">Sources</h3>
        <ul className="mt-3 space-y-3">
          {c.sources.map((x) => (
            <li key={x.href}>
              <a
                className="text-primary underline"
                href={x.href}
                target="_blank"
                rel="noreferrer"
              >
                {x.label}
              </a>
            </li>
          ))}
        </ul>
        <Link href={c.href} className="mt-8 inline-block font-semibold text-foreground">
          Open {c.shortName} calculator →
        </Link>
      </div>
      </article>
      </div>
    </div>
  );
}
