"use client";

import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Clock } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { WHATSAPP_URL } from "@/components/ui";
import { trackEvent } from "@/lib/analytics";

const links = [
  { name: "Inicio", href: "/" },
  { name: "Servicios", href: "/servicios" },
  { name: "Lentes y marcas", href: "/lentes" },
  { name: "Visítanos", href: "/visitanos" },
];

const paymentMethods = [
  { name: "Visa", logo: "/images/pagos/visa.svg", width: 25, height: 9 },
  { name: "Mastercard", logo: "/images/pagos/mastercard.svg", width: 26, height: 17 },
  { name: "American Express", logo: "/images/pagos/americanexpress.svg", width: 24, height: 24 },
];

const whatsappHref = `${WHATSAPP_URL}?text=${encodeURIComponent(
  "Hola, me gustaría obtener información sobre sus lentes y servicios en Plaza Dorada."
)}`;

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-950 text-neutral-400 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 py-16 grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-5 space-y-6">
          <Image
            src="/images/logo_sunglass_shop.png"
            alt="Sunglass Shop Óptica"
            width={468}
            height={100}
            className="h-10 w-auto aspect-[468/100]"
          />
          <p className="text-sm leading-relaxed max-w-sm">
            Óptica en Plaza Dorada, Mérida. Examen de la vista, micas, armazones y lentes de sol, con orientación honesta.
          </p>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("click_whatsapp", { location: "footer" })}
            className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.12em] text-emerald-400 hover:text-emerald-300 transition-colors"
          >
            <WhatsAppIcon size={16} />
            Enviar WhatsApp
          </a>
          <div className="space-y-3 pt-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500">Aceptamos tarjetas</p>
            <div className="flex items-center gap-2">
              {paymentMethods.map((pm) => (
                <span
                  key={pm.name}
                  title={pm.name}
                  className="flex h-8 w-12 items-center justify-center overflow-hidden rounded-md bg-white px-1.5"
                >
                  <Image
                    src={pm.logo}
                    alt={pm.name}
                    width={pm.width}
                    height={pm.height}
                    className="max-h-5 w-auto object-contain"
                  />
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="md:col-span-3">
          <h2 className="text-xs font-bold uppercase tracking-[0.22em] text-white mb-5">Navegación</h2>
          <ul className="space-y-3 text-sm">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white transition-colors">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <h2 className="text-xs font-bold uppercase tracking-[0.22em] text-white mb-5">Contacto</h2>
          <ul className="space-y-5 text-sm">
            <li className="flex items-start gap-3">
              <MapPin size={16} className="text-red-500 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="block text-white font-semibold">Plaza Dorada, Local 64</span>
                <span className="block">Calle 50 No. 143 x 15 y 19, Nueva Hidalgo. Entrada 3 por Soriana.</span>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Phone size={16} className="text-red-500 shrink-0 mt-0.5" />
              <a
                href="tel:9999874504"
                onClick={() => trackEvent("click_phone", { location: "footer" })}
                className="block text-white font-semibold hover:text-red-400 transition-colors"
              >
                9999 874504
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Clock size={16} className="text-red-500 shrink-0 mt-0.5" />
              <span className="block text-white font-semibold">Lunes a sábado, 11:00 a 20:00 h</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 py-6 flex flex-col md:flex-row justify-between gap-2 text-xs text-neutral-400">
          <p>© {currentYear} Sunglass Shop Óptica · Plaza Dorada, Mérida, Yucatán.</p>
          <p>Sitio de representación digital comercial. Desarrollado para el Señor Juan por CODIA.</p>
        </div>
      </div>
    </footer>
  );
}
