import Link from "next/link";
import { GuidePreview } from "@/components/brand/guide-preview";
import type { GuideDefinition } from "@/lib/guides/catalog";

export function GuideCard({ guide }: { guide: GuideDefinition }) {
  return (
    <Link href={guide.href} className="group flex min-w-0 flex-col justify-between gap-6 rounded-2xl border border-border bg-card p-5 transition hover:border-foreground/25 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground">
      <div>
        <h3 className="text-xl font-semibold leading-7 tracking-tight">{guide.title}</h3>
        <p className="mt-3 text-sm leading-6 text-muted">{guide.summary}</p>
        <span className="mt-4 inline-block text-sm font-semibold text-foreground group-hover:underline">Read guide →</span>
      </div>
      <GuidePreview slug={guide.slug} />
    </Link>
  );
}
