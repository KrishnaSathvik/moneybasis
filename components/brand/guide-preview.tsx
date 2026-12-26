import { guidePreviews } from "@/lib/guides/previews";

/** Example numbers on a guide card. Hidden on phones, where the title and summary are enough. */
export function GuidePreview({ slug }: { slug: string }) {
  const preview = guidePreviews[slug];
  if (!preview) throw new Error(`Missing guide preview: ${slug}`);
  return (
    <div data-guide-preview={slug} className="hidden min-w-0 rounded-xl border border-border bg-surface p-5 sm:block">
      <p className="text-xs leading-5 text-muted">{preview.context}</p>
      <dl className="mt-3 grid gap-y-2">
        {preview.values.map((item) => (
          <div key={item.label} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <dt className="text-sm leading-5 text-muted">{item.label}</dt>
            <dd className="font-semibold leading-tight tracking-tight">{item.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
