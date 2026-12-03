"use client";
import { useState, type FormEvent } from "react";
import { CheckCircle2, MessageCircle, Clock } from "lucide-react";
import { categories, company } from "@/data/mahaznaData";

const field = "mt-1.5 w-full rounded-md border border-sand bg-ivory px-4 py-3 text-ink placeholder:text-charcoal/60";

export default function QuickQuoteSection() {
  const [done, setDone] = useState(false);
  const options = [...categories.filter((c) => c !== "All"), "Other / Not sure"];

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const msg = ["Hello Mahazna International, I would like a quick trade quote.", "",
      `Product / Category: ${d.get("product")}`, `Target quantity: ${d.get("qty")}`,
      `Destination: ${d.get("port")}`, `Contact: ${d.get("contact")}`].join("\n");
    window.open(`${company.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
    setDone(true);
    e.currentTarget.reset();
    setTimeout(() => setDone(false), 8000);
  };

  return (
    <section className="mx-auto max-w-7xl px-5 py-20" aria-labelledby="quote-heading">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <h2 id="quote-heading" className="font-display text-3xl font-bold md:text-5xl">Request a Quick Trade Quote</h2>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-charcoal">Four fields, no account. Tell us what you need to buy or sell and we come back with price, terms and timeline.</p>
          <p className="mt-6 flex items-center gap-3 font-semibold"><Clock className="h-5 w-5 text-gold-dark" /> Quotation within 24 hours</p>
          <a href={`${company.whatsapp}?text=${encodeURIComponent("Hello Mahazna International, I would like to make an inquiry")}`} target="_blank" rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-3 rounded-md border-2 border-ink px-6 py-3 font-semibold transition-colors hover:bg-ink hover:text-cream">
            <MessageCircle className="h-5 w-5" /> WhatsApp desk: {company.phone}
          </a>
        </div>
        <form onSubmit={submit} className="rounded-lg border border-sand border-t-4 border-t-gold bg-ivory p-8">
          <label className="block text-sm font-medium">Product / Category
            <select name="product" required defaultValue="" className={field}>
              <option value="" disabled>Choose a category</option>
              {options.map((o) => <option key={o}>{o}</option>)}
            </select>
          </label>
          <label className="mt-5 block text-sm font-medium">Target quantity / MOQ
            <input name="qty" required placeholder="1 x 20ft Container, 5,000 Bags, 1 Unit" className={field} />
          </label>
          <label className="mt-5 block text-sm font-medium">Destination port / city
            <input name="port" required placeholder="Jebel Ali, Felixstowe, Karachi" className={field} />
          </label>
          <label className="mt-5 block text-sm font-medium">WhatsApp number or email
            <input name="contact" required placeholder="+92 300 0000000 or you@company.com" className={field} />
          </label>
          <button type="submit" className="mt-6 w-full rounded-md bg-gold px-7 py-3.5 font-semibold text-ink transition-colors hover:bg-gold-dark hover:text-white">Get Instant Quote</button>
          {done && (
            <p role="status" className="mt-4 flex items-start gap-2 rounded-md bg-gold-tint p-3 text-sm text-ink">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" /> WhatsApp opened with your details filled in. Press send there and we will reply within 24 hours.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
