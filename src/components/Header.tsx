"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Clock, MapPin, Phone, Menu, X } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { WHATSAPP_URL, btn, btnDark } from "@/components/ui";
import { trackEvent } from "@/lib/analytics";

const navLinks = [
  { name: "Inicio", href: "/" },
  { name: "Servicios", href: "/servicios" },
  { name: "Lentes y marcas", href: "/lentes" },
  { name: "Visítanos", href: "/visitanos" },
];

const whatsappHref = `${WHATSAPP_URL}?text=${encodeURIComponent(
  "Hola, me gustaría obtener información sobre sus lentes y servicios en Plaza Dorada."
)}`;

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);
  const wasMobileMenuOpen = useRef(false);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMobileMenuOpen(false);
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      wasMobileMenuOpen.current = true;
      firstMobileLinkRef.current?.focus({ preventScroll: true });
      return;
    }

    if (wasMobileMenuOpen.current) {
      wasMobileMenuOpen.current = false;
      menuButtonRef.current?.focus({ preventScroll: true });
    }
  }, [isMobileMenuOpen]);

  const handlePhoneClick = () => trackEvent("click_phone", { location: "header" });
  const handleWhatsappClick = () => trackEvent("click_whatsapp", { location: "header" });

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-neutral-950 text-neutral-300 text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 h-10 flex justify-between items-center gap-4">
          <div className="flex min-w-0 items-center gap-2">
            <MapPin size={13} className="text-gold-dark shrink-0" />
            <span className="truncate">Plaza Dorada, Local 64 · Mérida</span>
          </div>

          <div className="flex items-center gap-5 font-semibold">
            <span className="hidden lg:flex items-center gap-1.5 text-neutral-400">
              <Clock size={13} />
              Lun–Sáb · 11:00–20:00 h
            </span>
            <a
              href="tel:9999874504"
              onClick={handlePhoneClick}
              className="hidden sm:flex items-center gap-1.5 py-2 hover:text-white transition-colors"
            >
              <Phone size={13} />
              <span>9999 874504</span>
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWhatsappClick}
              className="flex items-center gap-1.5 py-2 text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <WhatsAppIcon size={13} />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      <div className="bg-[#f9f5eb]/92 backdrop-blur-xl border-b border-neutral-950/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 h-20 flex items-center justify-between gap-6">
          <Link href="/" className="flex items-center shrink-0" aria-label="Sunglass Shop Óptica, inicio">
            <Image
              src="/images/logo_sunglass_shop_blanco.png"
              alt="Sunglass Shop Óptica"
              width={468}
              height={100}
              className="h-9 w-auto"
              priority
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-8 text-[13px] font-bold uppercase tracking-[0.12em]">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative py-2 transition-colors after:absolute after:left-0 after:-bottom-px after:h-0.5 after:bg-red-600 after:transition-all ${
                    isActive
                      ? "text-neutral-950 after:w-full"
                      : "text-neutral-600 hover:text-neutral-950 after:w-0 hover:after:w-full"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:block shrink-0">
            <Link
              href="/visitanos"
              onClick={() => trackEvent("click_directions", { location: "header_cta" })}
              className={btnDark}
            >
              Cómo llegar
            </Link>
          </div>

          <button
            ref={menuButtonRef}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden -mr-2 p-2 text-neutral-950"
            aria-label={isMobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-neutral-950/10 bg-[#f9f5eb] px-5 pb-6 animate-menu-in">
            <nav className="flex flex-col divide-y divide-neutral-950/10">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    ref={link.href === "/" ? firstMobileLinkRef : undefined}
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`py-4 text-base font-bold uppercase tracking-[0.1em] flex items-center justify-between ${
                      isActive ? "text-neutral-950" : "text-neutral-600"
                    }`}
                  >
                    {link.name}
                    {isActive && <span className="w-1.5 h-1.5 bg-red-600 rounded-full" />}
                  </Link>
                );
              })}
            </nav>

            <div className="pt-4 grid gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  handleWhatsappClick();
                }}
                className={`${btn} bg-emerald-600 text-white hover:bg-emerald-700`}
              >
                <WhatsAppIcon size={16} />
                Enviar WhatsApp
              </a>
              <Link
                href="/visitanos"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  trackEvent("click_directions", { location: "mobile_menu" });
                }}
                className={btnDark}
              >
                <MapPin size={16} />
                Cómo llegar
              </Link>
              <a
                href="tel:9999874504"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  handlePhoneClick();
                }}
                className={`${btn} border border-neutral-300 text-neutral-950 hover:bg-white`}
              >
                <Phone size={16} />
                Llamar al 9999 874504
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
