import { ArrowUpRight } from "lucide-react";
import { financialSources, type SourceKey } from "@/lib/sources";

export function GuideSources({ sourceIds }: { sourceIds: SourceKey[] }) {
  return (
    <section id="sources" className="guide-sources" data-guide-section="sources">
      <h2>Sources</h2>
      <ul>
        {sourceIds.map((key) => {
          const source = financialSources[key];
          return (
            <li key={source.id}>
              <a href={source.url} rel="noreferrer">
                <span className="guide-source-title">{source.title}</span>
                <span className="guide-source-org">{source.organization}</span>
                <ArrowUpRight className="guide-source-icon" aria-hidden="true" />
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
