import { renderOgImage } from "@/lib/og";

export const alt = "How MoneyBasis works out your results";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage(
    "How it works",
    "See the math behind every calculator.",
  );
}
