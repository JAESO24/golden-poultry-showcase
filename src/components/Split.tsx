import type { ReactNode } from "react";

type Props = { as?: "h1" | "h2"; lines: ReactNode[]; className?: string; id?: string };

// Titre découpé en lignes masquées : ScrollMotion les fait monter une à une.
export default function Split({ as: Tag = "h2", lines, className = "", id }: Props) {
  return (
    <Tag className={`split ${className}`} id={id}>
      {lines.map((line, index) => <span className="line" key={index}><span>{line}</span></span>)}
    </Tag>
  );
}
