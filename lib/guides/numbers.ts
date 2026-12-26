import data from './fixtures.json';
const values: Record<string, number> = data.values;
function read(key: string) {
  if (!(key in values)) throw new Error(`Missing guide value: ${key}`);
  return values[key];
}
const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
/** Whole dollars, for example $2,023. */
export const money = (key: string) => dollars.format(read(key));
/** Rounded to the nearest thousand, for example $408,000. */
export const about = (key: string) => dollars.format(Math.round(read(key) / 1000) * 1000);
export const percent = (key: string, digits = 1) => `${read(key).toFixed(digits)}%`;
export const count = (key: string) => String(Math.round(read(key)));
/** Months in words, for example "16 years 5 months". */
export const time = (key: string) => {
  const months = Math.round(read(key));
  const years = Math.floor(months / 12);
  const rest = months % 12;
  return [years ? `${years} ${years === 1 ? 'year' : 'years'}` : '', rest ? `${rest} ${rest === 1 ? 'month' : 'months'}` : ''].filter(Boolean).join(' ');
};
