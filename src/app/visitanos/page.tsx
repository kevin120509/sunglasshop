import Image from "next/image";
import {
  ArrowRight,
  Car,
  Clock,
  ExternalLink,
  Info,
  MapPin,
  Phone,
} from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import Reveal from "@/components/Reveal";
import MapEmbed from "@/components/MapEmbed";
import { TrackedAnchor } from "@/components/TrackedLink";
import {
  WHATSAPP_URL,
  SectionHeading,
  btnLight,
  btnOutlineDark,
  btnPrimary,
  btnWhatsapp,
} from "@/components/ui";

const details = [
  {
    icon: MapPin,
    label: "Ubicación",
    value: "Plaza Dorada, Local 64",
    extra: "Calle 50 No. 143 x 15 y 19, Nueva Hidalgo",
  },
  {
    icon: Phone,
    label: "Teléfono",
    value: "9999 874504",
  },
  {
    icon: Clock,
    label: "Horario de atención",
    value: "Lunes a sábado",
    extra: "11:00 a 20:00 h",
  },
];

const whatsappVisitHref = `${WHATSAPP_URL}?text=${encodeURIComponent(
  "Hola, quisiera consultar dudas o agendar una visita a Sunglass Shop en Plaza Dorada."
)}`;

export default function VisitanosPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-neutral-950 text-white">
        <div className="absolute inset-0 bg-grid-light" aria-hidden="true" />
        <div className="absolute inset-x-0 top-0 h-1 bg-red-600" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-6 py-18 sm:py-24">
          <SectionHeading
            as="h1"
            eyebrow="Ubicación y contacto"
            title="Visítanos en Plaza Dorada"
            text="Estamos en Mérida, Yucatán. Ven a probarte armazones o contáctanos directamente."
            light
          />
        </div>
      </section>

      <section className="py-20 sm:py-24 bg-grid-dark">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <Reveal className="lg:col-span-7 h-full">
            <article className="h-full overflow-hidden rounded-[1.75rem] bg-neutral-950 text-white shadow-xl shadow-neutral-950/10">
              <div className="flex min-h-44 items-center justify-center border-b border-white/10 px-8 py-10">
                <Image
                  src="/images/logo_sunglass_shop.png"
                  alt="Sunglass Shop Óptica Plaza Dorada"
                  width={468}
                  height={100}
                  className="w-full max-w-[18rem] h-auto"
                />
              </div>

              <div className="p-8 sm:p-10 space-y-8">
                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-500">Local 64</p>
                  <h2 className="text-3xl font-extrabold tracking-[-0.04em]">Sunglass Shop Óptica</h2>
                  <p className="text-neutral-400">Plaza Dorada · Mérida, Yucatán</p>
                </div>

                <div className="divide-y divide-white/10 border-y border-white/10">
                  {details.map(({ icon: Icon, label, value, extra }) => (
                    <div key={label} className="py-5 flex gap-4">
                      <Icon size={18} className="text-red-500 shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-400">{label}</p>
                        <p className="text-lg font-semibold text-white">{value}</p>
                        {extra && <p className="text-sm text-neutral-400">{extra}</p>}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <TrackedAnchor
                    href="tel:9999874504"
                    eventName="click_phone"
                    eventParams={{ location: "visitanos_page" }}
                    className={btnLight}
                  >
                    <Phone size={16} />
                    Llamar
                  </TrackedAnchor>
                  <TrackedAnchor
                    href={whatsappVisitHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    eventName="click_whatsapp"
                    eventParams={{ location: "visitanos_page" }}
                    className={btnWhatsapp}
                  >
                    <WhatsAppIcon size={18} />
                    WhatsApp
                  </TrackedAnchor>
                  <TrackedAnchor
                    href="https://maps.google.com/?q=Plaza+Dorada+Merida"
                    target="_blank"
                    rel="noopener noreferrer"
                    eventName="click_directions"
                    eventParams={{ location: "visitanos_page" }}
                    className={`${btnPrimary} sm:col-span-2`}
                  >
                    <ExternalLink size={16} />
                    Abrir en Google Maps
                  </TrackedAnchor>
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-5 h-full">
            <article className="flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-neutral-950/10 bg-white">
              <div className="relative h-64 sm:h-72 border-b border-neutral-950/10 bg-[#f5f3ee]">
                <MapEmbed />
                <span className="absolute left-4 top-4 rounded-full bg-neutral-950 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-white shadow-lg">
                  Entrada 3 por Soriana · Local 64
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between gap-10 p-8 sm:p-10">
                <div className="space-y-5">
                  <h2 className="text-3xl font-extrabold tracking-[-0.04em] text-neutral-950">¿Cómo llegar al local?</h2>
                  <p className="text-neutral-600 leading-relaxed">
                    Ingresa a Plaza Dorada por la <strong className="font-bold text-neutral-950">Entrada 3, lado Soriana</strong>, y encontrarás Sunglass Shop Óptica en el Local 64.
                  </p>
                </div>

                <ul className="space-y-5 text-sm">
                  <li className="flex gap-3 rounded-[1rem] border border-neutral-950/10 bg-[#f5f3ee] p-4">
                    <Car size={18} className="text-red-600 shrink-0" />
                    <span className="text-neutral-600">Plaza Dorada cuenta con amplio estacionamiento.</span>
                  </li>
                  <li className="flex gap-3 rounded-[1rem] border border-neutral-950/10 bg-[#f5f3ee] p-4">
                    <Info size={18} className="text-red-600 shrink-0" />
                    <span className="text-neutral-600">
                      Te recomendamos llamarnos o escribirnos por WhatsApp antes de salir para confirmar disponibilidad de algún modelo o del examen de la vista.
                    </span>
                  </li>
                </ul>

                <TrackedAnchor
                  href={whatsappVisitHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="click_whatsapp"
                  eventParams={{ location: "visitanos_page" }}
                  className={`${btnOutlineDark} w-fit`}
                >
                  Confirmar antes de salir <ArrowRight size={16} />
                </TrackedAnchor>
              </div>
            </article>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
