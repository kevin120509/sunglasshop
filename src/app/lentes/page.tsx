import Image from "next/image";
import {
  ArrowRight,
  Cpu,
  Gem,
  Glasses,
  Sparkles,
  Sun,
  UserCheck,
} from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import CtaBanner from "@/components/CtaBanner";
import { TrackedAnchor } from "@/components/TrackedLink";
import { Eyebrow, SectionHeading, IconBox, WHATSAPP_URL, btnWhatsapp } from "@/components/ui";
import Reveal from "@/components/Reveal";
import { brands } from "@/lib/brands";

const categories = [
  {
    icon: Glasses,
    title: "Lentes ópticos",
    text: "Armazones duraderos, ligeros y cómodos para tu graduación diaria en materiales de acetato, metal y modelos combinados.",
    tag: "Dama, caballero y jóvenes",
  },
  {
    icon: Sparkles,
    title: "Micas digitalizadas",
    text: "Micas de visión sencilla, bifocales y progresivas panorámicas, con antirreflejante, fotocromático y filtro de luz azul.",
    tag: "Adaptadas a tu graduación",
  },
  {
    icon: Sun,
    title: "Lentes solares",
    text: "Protección contra la radiación UV del sol de Mérida en estilos clásicos, urbanos y deportivos. También pueden graduarse.",
    tag: "Filtro UV y polarizados",
  },
  {
    icon: UserCheck,
    title: "Asesoría de imagen",
    text: "Te ayudamos a elegir el armazón según la forma de tu rostro, tu estilo y el tipo de mica que necesitas.",
    tag: "Orientación personalizada",
    accent: true,
  },
];

const trends = [
  {
    icon: Cpu,
    title: "Lentes inteligentes Meta",
    text: "Lentes con cámara, audio y asistente integrados que se ven como un armazón convencional. Pregúntanos por las opciones con graduación.",
    note: "Pregunta por disponibilidad en tienda",
  },
  {
    icon: Gem,
    title: "Antirreflejante en tono oro",
    text: "Nuevos tratamientos antirreflejantes con reflejo dorado: la misma protección contra reflejos con un acabado más estético.",
    note: "Tratamientos según disponibilidad",
  },
];

const container = "max-w-7xl mx-auto px-5 sm:px-6";
const whatsappBrandsHref = `${WHATSAPP_URL}?text=${encodeURIComponent(
  "Hola, quisiera preguntar por la disponibilidad de marcas y modelos en Plaza Dorada."
)}`;

export default function LentesPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-neutral-950 text-white">
        <div className="absolute inset-0 bg-grid-light" aria-hidden="true" />
        <div className="absolute inset-x-0 top-0 h-1 bg-red-600" aria-hidden="true" />
        <div className={`${container} relative py-18 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end`}>
          <div className="lg:col-span-8">
            <SectionHeading
              as="h1"
              eyebrow="Armazones, micas y solares"
              title="Lentes y marcas para probar en tienda"
              text="Encuentra armazones, micas y lentes de sol en nuestra óptica de Plaza Dorada, con la asesoría para elegir lo que realmente necesitas."
              light
            />
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <TrackedAnchor
              href={whatsappBrandsHref}
              target="_blank"
              rel="noopener noreferrer"
              eventName="click_whatsapp"
              eventParams={{ location: "lentes_hero" }}
              className={btnWhatsapp}
            >
              <WhatsAppIcon size={18} />
              Preguntar disponibilidad
            </TrackedAnchor>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24 bg-grid-dark">
        <div className={`${container} space-y-12`}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Qué puedes encontrar"
              title="Cuatro formas de empezar"
              text="Información clara antes de venir a la tienda."
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map(({ icon: Icon, title, text, tag, accent }, i) => (
              <Reveal key={title} delay={i * 100} className="h-full">
                <article className="group flex h-full min-h-80 flex-col justify-between rounded-[1.5rem] border border-neutral-950/10 bg-white p-7 transition-all hover:-translate-y-1 hover:border-neutral-950 hover:shadow-xl hover:shadow-neutral-950/8">
                  <div className="space-y-6">
                    <IconBox accent={accent}>
                      <Icon size={20} />
                    </IconBox>
                    <div className="space-y-3">
                      <span className="text-xs font-bold uppercase tracking-[0.18em] text-red-600">0{i + 1}</span>
                      <h2 className="text-xl font-extrabold tracking-[-0.03em] text-neutral-950">{title}</h2>
                      <p className="text-sm text-neutral-600 leading-relaxed">{text}</p>
                    </div>
                  </div>
                  <p className="mt-8 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-neutral-600">
                    <span className="w-1.5 h-1.5 bg-red-600 rounded-full shrink-0" />
                    {tag}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="marcas" className="scroll-mt-32 py-20 sm:py-24 bg-white border-y border-neutral-950/10">
        <div className={`${container} space-y-12`}>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <SectionHeading
              eyebrow="Marcas en tienda"
              title="Marcas reconocidas, disponibles para probar"
              text="Ven a Plaza Dorada y pruébate los modelos disponibles en tienda."
            />
            <TrackedAnchor
              href={whatsappBrandsHref}
              target="_blank"
              rel="noopener noreferrer"
              eventName="click_whatsapp"
              eventParams={{ location: "lentes_brands" }}
              className={`${btnWhatsapp} shrink-0`}
            >
              <WhatsAppIcon size={18} />
              Preguntar por modelos
            </TrackedAnchor>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {brands.map((brand) => (
              <li
                key={brand.name}
                className="group flex min-h-36 flex-col justify-between rounded-[1.25rem] border border-neutral-950/10 bg-[#f5f3ee] p-6 transition-all hover:-translate-y-1 hover:border-neutral-950 hover:bg-white hover:shadow-lg hover:shadow-neutral-950/8"
              >
                <div className="flex h-14 items-center">
                  <Image
                    src={brand.logo}
                    alt={brand.name}
                    width={Math.round(brand.width)}
                    height={Math.round(brand.height)}
                    style={{ aspectRatio: `${brand.width} / ${brand.height}`, width: "auto", height: "auto" }}
                    className="max-h-10 max-w-[82%] object-contain"
                  />
                </div>
                <div className="mt-6 flex items-center justify-between gap-4 border-t border-neutral-950/10 pt-4">
                  <span className="text-sm font-bold tracking-[-0.01em] text-neutral-950">{brand.name}</span>
                  <ArrowRight size={15} className="text-neutral-400 transition-transform group-hover:translate-x-1 group-hover:text-red-600" />
                </div>
              </li>
            ))}
          </ul>

          <p className="text-sm text-neutral-600 max-w-3xl">
            Los modelos y marcas están sujetos a disponibilidad física en nuestra sucursal de Plaza Dorada. Escríbenos por WhatsApp si buscas un modelo específico.
          </p>
        </div>
      </section>

      <section className="py-20 sm:py-24 bg-neutral-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-light" aria-hidden="true" />
        <div className={`${container} relative space-y-12`}>
          <div className="max-w-3xl space-y-5">
            <Eyebrow light>Tendencias</Eyebrow>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.045em] text-balance">Lo nuevo en el mundo de los lentes</h2>
            <p className="text-lg text-neutral-400 leading-relaxed">Innovaciones explicadas de forma sencilla.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {trends.map(({ icon: Icon, title, text, note }, i) => (
              <Reveal key={title} delay={i * 120} className="h-full">
                <article className="flex h-full flex-col justify-between gap-10 rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-8 sm:p-10">
                  <div className="space-y-6">
                    <IconBox accent>
                      <Icon size={20} />
                    </IconBox>
                    <div className="space-y-3">
                      <h3 className="text-2xl font-extrabold tracking-[-0.035em]">{title}</h3>
                      <p className="text-neutral-400 leading-relaxed">{text}</p>
                    </div>
                  </div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-neutral-600">{note}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="¿No sabes qué lentes te convienen?"
        text="Escríbenos por WhatsApp o visítanos. Te orientamos según tu graduación, tu rostro y tu presupuesto."
        message="Hola, quisiera asesoría para elegir lentes en Plaza Dorada."
        location="lentes_page"
      />
    </div>
  );
}
