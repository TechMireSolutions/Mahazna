"use client";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { company, inquiryTypes } from "@/data/mahaznaData";

const field =
  "mt-1.5 w-full rounded-md border border-sand bg-cream/40 px-4 py-3 text-sm text-ink placeholder:text-charcoal/55 focus:border-gold-dark focus:bg-ivory focus:outline-none";

export default function ContactForm() {
  const sp = useSearchParams();
  const product = sp.get("product") ?? "";
  const type = sp.get("type");
  const [sent, setSent] = useState(false);

  const defaultType =
    type && (inquiryTypes as readonly string[]).includes(type)
      ? type
      : inquiryTypes[0];

  const defaultDetails = product
    ? `Interested in: ${product}\nTarget quantity / specs: `
    : "";

  const build = (f: HTMLFormElement) => {
    const d = new FormData(f);
    return [
      `Full Name: ${d.get("name")}`,
      `Company Name: ${d.get("company") || "N/A"}`,
      `Email Address: ${d.get("email")}`,
      `Phone / WhatsApp Number: ${d.get("phone")}`,
      `Inquiry Type: ${d.get("type")}`,
      "",
      "Product / Service Details:",
      `${d.get("details")}`,
    ].join("\n");
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const body = build(e.currentTarget);
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(
      "Trade Inquiry: " + (product || "Mahazna International")
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const whatsapp = (f: HTMLFormElement | null) => {
    if (!f) return;
    if (!f.reportValidity()) return;
    window.open(
      `${company.whatsapp}?text=${encodeURIComponent(build(f))}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <form
      onSubmit={submit}
      className="rounded-xl border border-sand border-t-4 border-t-gold bg-ivory p-8 shadow-sm"
      key={product + (type ?? "")}
    >
      <h2 className="font-display text-2xl font-bold text-ink">
        Send a Trade Inquiry
      </h2>
      <p className="mt-1 text-sm text-charcoal">
        Fields marked with <span className="font-semibold text-gold-dark">*</span> are required.
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold text-ink">
          Full Name <span className="text-gold-dark">*</span>
          <input
            name="name"
            required
            autoComplete="name"
            placeholder="Your full name"
            className={field}
          />
        </label>

        <label className="text-sm font-semibold text-ink">
          Company Name
          <input
            name="company"
            autoComplete="organization"
            placeholder="Your business or mill name"
            className={field}
          />
        </label>

        <label className="text-sm font-semibold text-ink">
          Email Address <span className="text-gold-dark">*</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            className={field}
          />
        </label>

        <label className="text-sm font-semibold text-ink">
          Phone / WhatsApp Number <span className="text-gold-dark">*</span>
          <input
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="+92-300-0000000"
            className={field}
          />
        </label>
      </div>

      <label className="mt-5 block text-sm font-semibold text-ink">
        Inquiry Type
        <select name="type" defaultValue={defaultType} className={field}>
          {inquiryTypes.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </label>

      <label className="mt-5 block text-sm font-semibold text-ink">
        Product / Service Details <span className="text-gold-dark">*</span>
        <textarea
          name="details"
          rows={5}
          required
          defaultValue={defaultDetails}
          placeholder="Specify product, GSM/specs, quantity, destination port, or machinery model..."
          className={field}
        />
      </label>

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-md bg-gold px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-gold-dark hover:text-white"
        >
          <Send className="h-4 w-4" /> Send Inquiry
        </button>
        <button
          type="button"
          onClick={(e) => whatsapp(e.currentTarget.form)}
          className="inline-flex items-center gap-2 rounded-md border-2 border-ink px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-cream"
        >
          <MessageCircle className="h-4 w-4" /> Send via WhatsApp
        </button>
      </div>

      {sent && (
        <p
          role="status"
          className="mt-4 flex items-start gap-2 rounded-md bg-gold-tint p-3.5 text-sm text-ink"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
          Your email client has been opened with your inquiry details. You can
          also use &ldquo;Send via WhatsApp&rdquo; for an immediate reply.
        </p>
      )}
    </form>
  );
}
