import { Fragment } from "react";

/** Paragraphs separated by blank lines, with **bold** lead-ins. */
export function GuideText({ children }: { children: string }) {
  return children.split("\n\n").map((paragraph) => (
    <p key={paragraph}>
      {paragraph.split("**").map((part, index) => (index % 2 ? <strong key={index}>{part}</strong> : <Fragment key={index}>{part}</Fragment>))}
    </p>
  ));
}
