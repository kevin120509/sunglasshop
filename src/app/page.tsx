import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Eye,
  Glasses,
  Layers,
  MapPin,
  Phone,
  Settings,
  Stethoscope,
} from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import Reveal from "@/components/Reveal";
import BrandCarousel from "@/components/BrandCarousel";
import MapEmbed from "@/components/MapEmbed";
import { TrackedAnchor, TrackedLink } from "@/components/TrackedLink";
import {
  WHATSAPP_URL,
  Eyebrow,
  SectionHeading,
  IconBox,
  btnOutlineDark,
  btnOutlineLight,
  btnWhatsapp,
} from "@/components/ui";
import { brands } from "@/lib/brands";

const highlights = [
  {
    icon: Eye,
    title: "Examen de la vista",
    text: "Medimos tu agudeza visual para conocer tu graduación y orientarte con claridad.",
    href: "/servicios",
    event: "view_services" as const,
  },
  {
    icon: Layers,
    title: "Micas y tratamientos",
    text: "Micas digitalizadas, antirreflejantes, fotocromáticas y protección contra luz azul.",
    href: "/servicios#micas",
    event: "view_services" as const,
  },
  {
    icon: Glasses,
    title: "Armazones y solares",
    text: "Armazones de marca y lentes de sol para probar en tienda, según tu rostro y uso diario.",
    href: "/lentes",
    event: "view_products" as const,
  },
  {
    icon: Settings,
    title: "Ajuste y reparación",
    text: "Nivelación de varillas, cambio de plaquetas y ajuste para que tus lentes queden bien.",
    href: "/servicios#servicios",
    event: "view_services" as const,
  },
];

const steps = [
  {
    icon: Eye,
    title: "Resolvemos tu problema visual",
    text: "Examen de la vista para conocer tu graduación y detectar si necesitas atención médica adicional.",
  },
  {
    icon: Layers,
    title: "Te asesoramos en la mica",
    text: "Te explicamos micas y tratamientos según tu uso diario, sin tecnicismos innecesarios.",
  },
  {
    icon: Glasses,
    title: "Eliges tu armazón",
    text: "Eliges un armazón de marca que se adapte a tu rostro, estilo y presupuesto.",
  },
];

const heroBrands = brands.slice(0, 4);
const whatsappHeroHref = `${WHATSAPP_URL}?text=${encodeURIComponent(
  "Hola, quisiera información sobre sus lentes y servicios en Plaza Dorada."
)}`;

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden bg-neutral-950 text-white">
        <div className="absolute inset-0 bg-grid-light" aria-hidden="true" />
        <div className="absolute inset-x-0 top-0 h-1 bg-red-600" aria-hidden="true" />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-6 py-16 sm:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7 space-y-8">
            <div className="animate-fade-up">
              <Eyebrow light>Mérida, Yucatán</Eyebrow>
            </div>

            <div className="space-y-6 animate-fade-up animate-delay-100">
              <h1>
                <Image
                  src="/images/logo_sunglass_shop.png"
                  alt="Sunglass Shop Óptica"
                  width={1685}
                  height={360}
                  priority
                  className="w-full max-w-xl h-auto"
                />
              </h1>
              <p className="text-xl sm:text-2xl text-neutral-200 leading-snug max-w-2xl text-pretty">
                <span className="text-gold font-semibold">Examen de la vista</span> y orientación especializada.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 animate-fade-up animate-delay-200">
              <TrackedAnchor
                href={whatsappHeroHref}
                target="_blank"
                rel="noopener noreferrer"
                eventName="click_whatsapp"
                eventParams={{ section: "inicio" }}
                className={btnWhatsapp}
              >
                <WhatsAppIcon size={18} /> Enviar WhatsApp
              </TrackedAnchor>
              <TrackedLink
                href="/visitanos"
                eventName="click_directions"
                eventParams={{ section: "inicio" }}
                className={btnOutlineLight}
              >
                <MapPin size={18} /> Cómo llegar
              </TrackedLink>
              <TrackedAnchor
                href="tel:9999874504"
                eventName="click_phone"
                eventParams={{ section: "inicio" }}
                className="inline-flex min-h-12 items-center justify-center gap-2 px-2 text-sm font-bold uppercase tracking-[0.12em] text-neutral-300 hover:text-white transition-colors"
              >
                <Phone size={16} /> 9999 874504
              </TrackedAnchor>
            </div>
          </div>

          <div className="lg:col-span-5 animate-fade-up animate-delay-300">
            <div className="overflow-hidden rounded-[2rem] bg-[#f9f5eb] text-neutral-950 shadow-2xl shadow-black/30">
              <div className="border-b border-neutral-950/10">
                <Image
                  src="/images/local-fachada-hero.jpg"
                  alt="Fachada real de Sunglass Shop Óptica en Plaza Dorada, Mérida"
                  width={1367}
                  height={1151}
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  className="w-full h-auto"
                  priority
                />
              </div>

              <div className="grid grid-cols-2 border-b border-neutral-950/10">
                {heroBrands.map((brand) => (
                  <div key={brand.name} className="flex h-20 items-center justify-center border-neutral-950/10 px-5 odd:border-r first:border-b [&:nth-child(2)]:border-b">
                    <Image
                      src={brand.logo}
                      alt={brand.name}
                      width={Math.round(brand.width)}
                      height={Math.round(brand.height)}
                      style={{ aspectRatio: `${brand.width} / ${brand.height}`, width: "auto", height: "auto" }}
                      className="max-h-8 max-w-full object-contain"
                    />
                  </div>
                ))}
              </div>

              <div className="space-y-5 p-7 sm:p-8">
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-gold-dark shrink-0 mt-0.5" />
                  <div className="space-y-1 text-sm">
                    <strong className="block font-bold text-base">Plaza Dorada, Local 64</strong>
                    <span className="block text-neutral-600">Calle 50 No. 143 x 15 y 19, Nueva Hidalgo</span>
                    <span className="block text-neutral-600">Entrada 3 por Soriana</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock size={18} className="text-gold-dark shrink-0 mt-0.5" />
                  <div className="space-y-1 text-sm">
                    <strong className="block font-bold text-base">Lunes a sábado</strong>
                    <span className="block text-neutral-600">11:00 a 20:00 h</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative border-t border-white/10">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 py-5 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-neutral-400">
            <span className="flex items-center gap-2"><MapPin size={15} className="text-gold" /> Local 64, Plaza Dorada</span>
            <span className="flex items-center gap-2"><Clock size={15} className="text-gold" /> Lunes a sábado · 11:00 a 20:00 h</span>
            <span className="flex items-center gap-2"><Phone size={15} className="text-gold" /> 9999 874504</span>
          </div>
        </div>
      </section>

      <BrandCarousel />

      <section className="py-20 sm:py-24 bg-grid-dark">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <SectionHeading
              eyebrow="Qué encontrarás"
              title="La información importante, sin rodeos"
              text="Servicios, micas, armazones y atención en tienda organizados para que encuentres rápido lo que necesitas."
            />
            <Link href="/servicios" className={`${btnOutlineDark} shrink-0`}>
              Ver todos los servicios <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {highlights.map(({ icon: Icon, title, text, href, event }, i) => (
              <Reveal key={title} delay={i * 100} className="h-full">
                <TrackedLink
                  href={href}
                  eventName={event}
                  eventParams={{ location: "home_highlight" }}
                  className="group flex h-full min-h-72 flex-col justify-between rounded-[1.5rem] border border-neutral-950/10 bg-white p-7 transition-all hover:-translate-y-1 hover:border-neutral-950 hover:shadow-xl hover:shadow-neutral-950/8"
                >
                  <div className="space-y-6">
                    <IconBox>
                      <Icon size={20} />
                    </IconBox>
                    <div className="space-y-3">
                      <span className="text-xs font-bold uppercase tracking-[0.18em] text-gold-dark">0{i + 1}</span>
                      <h3 className="text-xl font-extrabold tracking-[-0.03em] text-neutral-950">{title}</h3>
                      <p className="text-sm text-neutral-600 leading-relaxed">{text}</p>
                    </div>
                  </div>
                  <span className="mt-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-neutral-950">
                    Ver información
                    <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </TrackedLink>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24 bg-white border-y border-neutral-950/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 space-y-14">
          <SectionHeading
            eyebrow="Cómo te atendemos"
            title="Tres pasos, en el orden correcto"
            text="Antes de hablar de armazones, nos aseguramos de que realmente veas bien."
          />

          <ol className="grid grid-cols-1 lg:grid-cols-3 gap-px overflow-hidden rounded-[1.5rem] border border-neutral-950/10 bg-neutral-950/10">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="bg-white p-8 sm:p-10">
                <Reveal delay={i * 120} className="space-y-8">
                  <div className="flex items-center justify-between">
                    <span className="text-5xl font-extrabold tracking-[-0.06em] text-neutral-200">0{i + 1}</span>
                    <IconBox>
                      <Icon size={20} />
                    </IconBox>
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-2xl font-extrabold tracking-[-0.035em] text-neutral-950">{title}</h3>
                    <p className="text-neutral-600 leading-relaxed">{text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal delay={100}>
            <div className="rounded-[1.5rem] border-l-4 border-gold bg-[#f9f5eb] p-8 sm:p-10 flex flex-col sm:flex-row gap-6">
              <IconBox accent>
                <Stethoscope size={20} />
              </IconBox>
              <div className="space-y-2">
                <h3 className="text-xl font-extrabold tracking-[-0.03em] text-neutral-950">Te decimos con honestidad qué podemos resolver</h3>
                <p className="text-neutral-600 leading-relaxed max-w-3xl">
                  Corregimos miopía, hipermetropía, astigmatismo y vista cansada. Si detectamos algo que requiera oftalmólogo, te lo decimos y te canalizamos.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-neutral-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-light" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-6 py-18 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <Eyebrow light>Visítanos</Eyebrow>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-[-0.05em] text-balance">
              Estamos en Plaza Dorada, Local 64.
            </h2>
            <p className="max-w-2xl text-lg text-neutral-400 leading-relaxed">
              Entrada 3 por Soriana. Lunes a sábado, 11:00 a 20:00 h.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <TrackedAnchor
                href={whatsappHeroHref}
                target="_blank"
                rel="noopener noreferrer"
                eventName="click_whatsapp"
                eventParams={{ section: "inicio" }}
                className={btnWhatsapp}
              >
                <WhatsAppIcon size={18} /> Enviar WhatsApp
              </TrackedAnchor>
              <TrackedLink
                href="/visitanos"
                eventName="click_directions"
                eventParams={{ section: "inicio" }}
                className={btnOutlineLight}
              >
                Ver ubicación y horario <ArrowRight size={16} />
              </TrackedLink>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="h-72 sm:h-88 overflow-hidden rounded-[1.5rem] border border-white/15">
              <MapEmbed />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
