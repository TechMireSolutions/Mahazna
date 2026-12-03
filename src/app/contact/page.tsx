import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MapPin, Phone, Clock, MessageCircle } from "lucide-react";
import PageHero from "@/components/PageHero";
import ContactForm from "./ContactForm";
import { company } from "@/data/mahaznaData";

export const metadata: Metadata = { title: "Contact Us" };

export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Trade Desk & Inquiries"
        title="Contact Us"
        text="Have a sourcing inquiry, export requirement, or machinery import request? Reach out to our team for a prompt quotation."
      />

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Suspense fallback={<div className="shimmer h-96 rounded-xl" />}>
            <ContactForm />
          </Suspense>
        </div>

        <aside className="space-y-6 lg:col-span-5">
          <div className="rounded-xl border border-sand border-t-4 border-t-gold bg-ivory p-8 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">
              Office &amp; Contact Information
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-ink">
              Karachi Head Office
            </h2>
            <ul className="mt-6 space-y-5 text-sm text-charcoal sm:text-base">
              <li className="flex gap-3.5">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold-dark" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-ink">
                    Head Office
                  </p>
                  <p className="mt-0.5">{company.address}</p>
                </div>
              </li>
              <li className="flex gap-3.5">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-gold-dark" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-ink">
                    Email
                  </p>
                  <a
                    href={`mailto:${company.email}`}
                    className="mt-0.5 block font-medium text-ink underline decoration-gold/60 underline-offset-4 hover:text-gold-dark"
                  >
                    {company.email}
                  </a>
                </div>
              </li>
              <li className="flex gap-3.5">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-gold-dark" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-ink">
                    Phone / WhatsApp
                  </p>
                  <a
                    href={`tel:${company.phone}`}
                    className="mt-0.5 block font-medium text-ink hover:text-gold-dark"
                  >
                    {company.phone}
                  </a>
                </div>
              </li>
              <li className="flex gap-3.5">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-gold-dark" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-ink">
                    Business Hours
                  </p>
                  <p className="mt-0.5">{company.hours}</p>
                </div>
              </li>
            </ul>

            <a
              href={`${company.whatsapp}?text=${encodeURIComponent(
                "Hello Mahazna International, I would like to discuss a trade inquiry."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-md bg-ink px-5 py-3 text-sm font-semibold text-cream transition-colors hover:bg-gold hover:text-ink"
            >
              <MessageCircle className="h-4 w-4" /> Chat Directly on WhatsApp
            </a>
          </div>

          <div className="overflow-hidden rounded-xl border border-sand bg-ivory shadow-sm">
            <iframe
              title="Mahazna International head office map"
              src={company.mapEmbed}
              loading="lazy"
              className="h-80 w-full border-0"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </aside>
      </section>
    </>
  );
}
