import SplitText from "./animations/SplitText";
import BlurText from "./animations/BlurText";

export default function PageHero({
  title,
  text,
  eyebrow = "Mahazna International",
}: {
  title: string;
  text: string;
  eyebrow?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-sand bg-gradient-to-br from-cream-2 via-cream to-cream-2">
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-5 py-14 md:py-20">
        <p className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold-tint px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-gold-dark">
          {eyebrow}
        </p>
        <SplitText
          text={title}
          className="mt-4 max-w-3xl font-display text-4xl font-bold leading-tight text-ink md:text-6xl"
        />
        <BlurText
          text={text}
          className="mt-5 max-w-2xl text-lg leading-relaxed text-charcoal"
        />
        <div className="mt-8 h-1 w-20 rounded-full bg-gold" />
      </div>
    </section>
  );
}
