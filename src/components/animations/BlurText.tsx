export default function BlurText({ text, className = "", delay = 0.025, start = 0.3 }: { text: string; className?: string; delay?: number; start?: number }) {
  return (
    <p className={className} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i} aria-hidden="true" className="blur-in" style={{ animationDelay: `${start + i * delay}s`, marginRight: "0.3em" }}>{w}</span>
      ))}
    </p>
  );
}
