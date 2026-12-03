import type { ElementType } from "react";

export default function SplitText({ text, as: Tag = "h1", className = "", delay = 0.05 }: { text: string; as?: ElementType; className?: string; delay?: number }) {
  return (
    <Tag className={className} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i} aria-hidden="true" className="word-in" style={{ animationDelay: `${i * delay}s`, marginRight: "0.28em" }}>{w}</span>
      ))}
    </Tag>
  );
}
