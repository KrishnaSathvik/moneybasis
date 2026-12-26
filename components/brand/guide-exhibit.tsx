import fixtures from "@/lib/guides/fixtures.json";

export type Exhibit = { title: string; columns: string[]; rows: (string | number)[][]; formats: string[]; kind: string; series: number[]; caseIds: string[] };
export const guideExhibits: Record<string, Exhibit> = fixtures.exhibits;
const colors = ["var(--chart-primary)", "var(--chart-growth)"];

/** Whole dollars, with a real minus sign for debts. */
export function formatGuideCell(value: string | number, format: string) {
  if (typeof value === "string") return value;
  if (format === "money") return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(value);
}

/** Round gaps for the chart's money labels: 1, 2, 2.5 or 5 times a power of ten. */
function niceStep(rough: number) {
  const power = 10 ** Math.floor(Math.log10(rough));
  return power * ([1, 2, 2.5, 5, 10].find((size) => size * power >= rough - 1e-9) ?? 10);
}

function LineChart({ exhibit: e, id }: { exhibit: Exhibit; id: string }) {
  const values = e.rows.flatMap((row) => e.series.map((index) => Number(row[index])));
  const step = niceStep(Math.max(1, ...values) / 4);
  const steps = Math.ceil(Math.max(1, ...values) / step - 1e-9);
  const top = step * steps;
  const first = Number(e.rows[0][0]);
  const last = Number(e.rows.at(-1)![0]);
  const x = (value: number) => 88 + ((value - first) / (last - first || 1)) * 610;
  const y = (value: number) => 258 - (value / top) * 236;
  const short = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", notation: "compact", minimumFractionDigits: 0, maximumFractionDigits: 1 });
  return (
    <>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
        {e.series.map((column, index) => (
          <span key={column} className="flex items-center gap-2">
            <span aria-hidden="true" style={{ backgroundColor: colors[index % 2] }} className="h-1 w-6 rounded" />
            {e.columns[column]}
          </span>
        ))}
      </div>
      <svg viewBox="0 0 720 320" role="img" aria-labelledby={`${id}-chart-title`} className="mt-4 block h-auto w-full max-w-[760px]">
        <title id={`${id}-chart-title`}>{`${e.title}. The numbers are listed below the chart.`}</title>
        {Array.from({ length: steps + 1 }, (_, index) => index * step).map((amount) => (
          <g key={amount}>
            <line x1="88" x2="698" y1={y(amount)} y2={y(amount)} stroke="var(--border)" />
            <text x="80" y={y(amount) + 5} textAnchor="end" fill="var(--muted)" className="guide-chart-text">{short.format(amount)}</text>
          </g>
        ))}
        {e.rows.map((row) => (
          <text key={String(row[0])} x={x(Number(row[0]))} y="286" textAnchor="middle" fill="var(--muted)" className="guide-chart-text">{row[0]}</text>
        ))}
        <text x="393" y="314" textAnchor="middle" fill="var(--muted)" className="guide-chart-text">{e.columns[0]}</text>
        {e.series.map((column, index) => (
          <g key={column}>
            <polyline points={e.rows.map((row) => `${x(Number(row[0]))},${y(Number(row[column]))}`).join(" ")} fill="none" stroke={colors[index % 2]} strokeWidth="3" />
            {e.rows.map((row) => (
              <circle key={String(row[0])} cx={x(Number(row[0]))} cy={y(Number(row[column]))} r="3.5" fill={colors[index % 2]} />
            ))}
          </g>
        ))}
      </svg>
    </>
  );
}

function Bars({ exhibit: e }: { exhibit: Exhibit }) {
  const series = e.series[0] ?? 1;
  const total = e.rows.reduce((sum, row) => sum + Math.abs(Number(row[series])), 0) || 1;
  return (
    <dl className="mt-5 space-y-4">
      {e.rows.map((row) => (
        <div key={String(row[0])}>
          <div className="mb-1.5 flex flex-wrap justify-between gap-2 text-sm">
            <dt>{row[0]}</dt>
            <dd className="font-semibold tabular-nums">{formatGuideCell(row[series], e.formats[series])}</dd>
          </div>
          <div className="guide-bar-track" aria-hidden="true">
            <div className="guide-bar-fill" style={{ width: `${(Math.abs(Number(row[series])) / total) * 100}%`, backgroundColor: colors[0] }} />
          </div>
        </div>
      ))}
    </dl>
  );
}

function Stacked({ exhibit: e }: { exhibit: Exhibit }) {
  return (
    <>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
        <span className="flex items-center gap-2"><span aria-hidden="true" className="h-3 w-3 rounded-sm" style={{ backgroundColor: "var(--chart-primary)" }} />{e.columns[1]}</span>
        <span className="flex items-center gap-2"><span aria-hidden="true" className="h-3 w-3 rounded-sm" style={{ backgroundColor: "var(--chart-cost)" }} />{e.columns[2]}</span>
      </div>
      <dl className="mt-5 space-y-5">
        {e.rows.map((row) => {
          const loan = Number(row[1]);
          const interest = Number(row[2]);
          return (
            <div key={String(row[0])}>
              <div className="mb-1.5 flex flex-wrap justify-between gap-x-4 gap-y-1 text-sm">
                <dt className="font-semibold">{e.columns[0]} {row[0]}</dt>
                <dd className="tabular-nums text-muted">{formatGuideCell(loan, "money")} to the loan, {formatGuideCell(interest, "money")} to interest</dd>
              </div>
              <div className="flex h-6 overflow-hidden rounded-full" aria-hidden="true">
                <span style={{ width: `${(loan / (loan + interest)) * 100}%`, backgroundColor: "var(--chart-primary)" }} />
                <span className="flex-1" style={{ backgroundColor: "var(--chart-cost)" }} />
              </div>
            </div>
          );
        })}
      </dl>
    </>
  );
}

function ExhibitTable({ exhibit: e }: { exhibit: Exhibit }) {
  return (
    <div className="mt-4 overflow-x-auto rounded-xl border border-border" role="region" aria-label={e.title} tabIndex={0}>
      <table className="guide-table">
        <caption className="sr-only">{e.title}</caption>
        <thead>
          <tr>
            {e.columns.map((column, index) => (
              <th key={column} scope="col" className={index === 0 ? undefined : "num"}>{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {e.rows.map((row) => (
            <tr key={String(row[0]) + String(row[1])}>
              {row.map((value, index) =>
                index === 0 ? (
                  <th key={index} scope="row" className="font-medium">{formatGuideCell(value, e.formats[index])}</th>
                ) : (
                  <td key={index} className="num">{formatGuideCell(value, e.formats[index])}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function GuideExhibit({ id }: { id: string }) {
  const e = guideExhibits[id];
  if (!e) throw new Error(`Unknown guide exhibit ${id}`);
  return (
    <figure data-exhibit={id} className="guide-exhibit my-7 min-w-0" aria-labelledby={`${id}-title`}>
      <figcaption id={`${id}-title`} className="text-base font-semibold">{e.title}</figcaption>
      {e.kind === "bars" ? <Bars exhibit={e} /> : null}
      {e.kind === "stacked" ? <Stacked exhibit={e} /> : null}
      {e.kind === "table" ? <ExhibitTable exhibit={e} /> : null}
      {e.kind === "line" ? (
        <>
          <LineChart exhibit={e} id={id} />
          <details className="mt-3">
            <summary className="flex cursor-pointer items-center text-sm font-semibold">Show the numbers</summary>
            <ExhibitTable exhibit={e} />
          </details>
        </>
      ) : null}
    </figure>
  );
}
