"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { Eyebrow, WHATSAPP_URL, btnOutlineLight, btnWhatsapp } from "@/components/ui";
import { trackEvent } from "@/lib/analytics";

export default function CtaBanner({
  title,
  text,
  message,
  location,
}: {
  title: string;
  text: string;
  message: string;
  location: string;
}) {
  return (
    <section className="bg-neutral-950 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-light" aria-hidden="true" />
      <div className="absolute left-0 top-0 h-full w-1.5 bg-red-600" aria-hidden="true" />
      <div className="relative max-w-6xl mx-auto px-5 sm:px-6 py-16 sm:py-20 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
        <div className="space-y-4 max-w-2xl">
          <Eyebrow light>Atención en tienda</Eyebrow>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.04em] text-balance">{title}</h2>
          <p className="text-neutral-400 text-base leading-relaxed">{text}</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <a
            href={`${WHATSAPP_URL}?text=${encodeURIComponent(message)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("click_whatsapp", { location })}
            className={btnWhatsapp}
          >
            <WhatsAppIcon size={18} />
            Escríbenos por WhatsApp
          </a>
          <Link href="/visitanos" className={btnOutlineLight}>
            Cómo llegar <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
