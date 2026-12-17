import Image from "next/image";
import {
  Award,
  Camera,
  Check,
  ClipboardCheck,
  Eye,
  Feather,
  Focus,
  Gem,
  MonitorSmartphone,
  Plus,
  Ruler,
  Settings,
  ShieldCheck,
  Sparkles,
  Split,
  Stethoscope,
  SunMoon,
  Waves,
} from "lucide-react";
import CtaBanner from "@/components/CtaBanner";
import BrandVideos from "@/components/BrandVideos";
import { SectionHeading, IconBox } from "@/components/ui";
import Reveal from "@/components/Reveal";

const services = [
  {
    icon: Eye,
    title: "Examen de la vista",
    text: "Medimos tu agudeza visual para corregir miopía, hipermetropía, astigmatismo y presbicia (vista cansada). Te explicamos tu graduación sin tecnicismos.",
    note: "Si detectamos algo fuera de nuestro alcance, te canalizamos con un oftalmólogo",
  },
  {
    icon: ShieldCheck,
    title: "Asesoría de imagen",
    text: "Te orientamos para elegir el armazón que mejor se adapte a la forma de tu rostro, tu estilo personal, tu uso diario y el tipo de mica que necesitas.",
    note: "Recomendación práctica según tus facciones",
  },
  {
    icon: Sparkles,
    title: "Micas y tratamientos",
    text: "Micas digitalizadas de visión sencilla, bifocales y progresivas, con tratamientos antirreflejantes, fotocromáticos y protección contra luz azul.",
    note: "Opciones según tu graduación y estilo de vida",
  },
  {
    icon: Settings,
    title: "Ajuste y Hospital de Lentes",
    text: "Ajustamos tus lentes después del examen para que la mica quede en la posición correcta. También realizamos nivelación de varillas, cambio de plaquetas y reparaciones.",
    note: "Disponibilidad de refacciones específicas sujeta a revisión en tienda",
    accent: true,
  },
];

const micaRanges = [
  {
    name: "Básica",
    text: "Corrige tu graduación de forma funcional. Una opción de entrada para necesidades visuales sencillas.",
  },
  {
    name: "Estándar",
    text: "Mejor calidad óptica y mayor comodidad para el uso diario, con opción de agregar tratamientos.",
  },
  {
    name: "Panorámica",
    text: "Campo de visión más amplio y nítido, con mejor adaptación. Es la que recomendamos para una visión óptima.",
    recommended: true,
  },
];

const lensDesigns = [
  {
    icon: Focus,
    name: "Monofocal",
    text: "Corrige una sola distancia: lejos, cerca o intermedia. La opción más común para miopía, hipermetropía y astigmatismo.",
  },
  {
    icon: Split,
    name: "Bifocal",
    text: "Dos zonas en la misma mica: visión de lejos y de cerca. Útil cuando la vista cansada se suma a otra graduación.",
  },
  {
    icon: Waves,
    name: "Progresivo",
    text: "Lejos, intermedio y cerca en una sola mica, con transición suave y sin línea visible. Recomendado para presbicia.",
  },
];

const treatments = [
  { icon: Award, name: "Varilux · Essilor", text: "Micas progresivas de una de las marcas líderes a nivel mundial." },
  { icon: Gem, name: "Carl Zeiss", text: "Micas de precisión de uno de los fabricantes ópticos más reconocidos del mundo." },
  { icon: Camera, name: "Kodak Lens", text: "Micas de alta calidad para resolver distintos problemas visuales." },
  {
    icon: MonitorSmartphone,
    name: "DEESIK Blue HD X6",
    text: "Micas con protección contra luz azul y antirreflejante con capa hidrofóbica fácil de limpiar.",
    brochure: "/folletos/folleto-micas-deesik-blue-hd-x6-realistic-v2.pdf",
  },
  {
    icon: SunMoon,
    name: "Transitions Gen S · XTRAactive",
    text: "Fotocromáticos que se aclaran u oscurecen según la luz; el XTRAactive alcanza su tono más oscuro incluso dentro del auto.",
    brochure: "/folletos/folleto-lentes-transitions-gen-s-realistic-v2.pdf",
  },
  { icon: Sparkles, name: "Crizal", text: "Tratamiento antirreflejante que reduce reflejos y facilita la limpieza." },
  { icon: Feather, name: "MR-7 · MR-8", text: "Materiales de alto índice: micas más delgadas y ligeras, ideales para graduaciones altas." },
];

const micaBrands = [
  { name: "Varilux", logo: "/images/micas/varilux.svg", width: 186.29, height: 55.47 },
  { name: "Carl Zeiss", logo: "/images/micas/zeiss.svg", width: 566.93, height: 566.93 },
  { name: "Transitions", logo: "/images/micas/transitions.svg", width: 186.29, height: 52.27 },
  { name: "Kodak", logo: "/images/micas/kodak.svg", width: 198.32, height: 136.24 },
  { name: "Essilor", logo: "/images/micas/essilor.svg", width: 198.32, height: 137.34 },
];

const deliveryChecks = [
  "Medida y color del armazón adecuados a tu rostro y a tu graduación",
  "Tipo y color de mica confirmados según tu pedido",
  "Alineación correcta de las micas",
  "Inclinación del armazón revisada de perfil",
];

const faqs = [
  {
    q: "¿Qué problemas visuales pueden resolver en la óptica?",
    a: "Corregimos la agudeza visual: miopía, hipermetropía, astigmatismo y presbicia (vista cansada). Cataratas, glaucoma o complicaciones por diabetes o hipertensión deben ser atendidas por un médico oftalmólogo; si notamos alguna señal, te lo indicamos con honestidad.",
  },
  {
    q: "¿Por qué hay tanta diferencia de precio entre unas micas y otras?",
    a: "La calidad del material y de los tratamientos influye directamente en qué tan bien ves y qué tan rápido te adaptas. Muchas veces la falta de adaptación a unos lentes se debe a materiales de baja calidad. Te explicamos las diferencias para que elijas con información.",
  },
  {
    q: "¿Qué diferencia hay entre micas monofocales, bifocales y progresivas?",
    a: "Las monofocales (visión sencilla) corrigen una sola distancia. Las bifocales tienen dos zonas: lejos y cerca. Las progresivas permiten ver a todas las distancias con una transición suave, sin línea visible.",
  },
  {
    q: "¿Por qué es importante ajustar los lentes después de hacerlos?",
    a: "Al colocar las micas cambia el peso y la posición del armazón, y puede curvarse hacia adentro o hacia afuera. El armazón debe tener una ligera inclinación (ángulo pantoscópico) y la altura y distancia correctas; esto es especialmente importante para leer con progresivos.",
  },
  {
    q: "¿Necesito cita para el examen de la vista?",
    a: "Te recomendamos escribirnos por WhatsApp o llamarnos antes de tu visita para confirmar disponibilidad.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

const container = "max-w-7xl mx-auto px-5 sm:px-6";
const sectionNav = [
  { label: "Servicios", href: "#servicios" },
  { label: "Micas", href: "#micas" },
  { label: "Tratamientos", href: "#tratamientos" },
  { label: "Preguntas", href: "#preguntas" },
];

export default function ServiciosPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }}
      />

      <section className="relative overflow-hidden bg-neutral-950 text-white">
        <div className="absolute inset-0 bg-grid-light" aria-hidden="true" />
        <div className="absolute inset-x-0 top-0 h-1 bg-red-600" aria-hidden="true" />
        <div className={`${container} relative py-18 sm:py-24 space-y-10`}>
          <SectionHeading
            as="h1"
            eyebrow="Servicios ópticos"
            title="Primero resolvemos cómo ves"
            text="Te explicamos con claridad cada paso para que tomes la mejor decisión sobre tu vista y tus lentes."
            light
          />
          <nav aria-label="Secciones de servicios" className="flex flex-wrap gap-2">
            {sectionNav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full border border-white/15 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-neutral-300 transition-colors hover:border-red-500 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section id="servicios" className="scroll-mt-32 py-20 sm:py-24 bg-grid-dark">
        <div className={`${container} space-y-12`}>
          <SectionHeading
            eyebrow="Atención principal"
            title="Cuatro servicios, una sola prioridad: que veas bien"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {services.map(({ icon: Icon, title, text, note, accent }, i) => (
              <Reveal key={title} delay={i * 100} className="h-full">
                <article className="group flex h-full flex-col justify-between gap-10 rounded-[1.5rem] border border-neutral-950/10 bg-white p-8 sm:p-10 transition-all hover:-translate-y-1 hover:border-neutral-950 hover:shadow-xl hover:shadow-neutral-950/8">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <IconBox accent={accent}>
                        <Icon size={20} />
                      </IconBox>
                      <span className="text-4xl font-extrabold tracking-[-0.06em] text-neutral-200">0{i + 1}</span>
                    </div>
                    <div className="space-y-3">
                      <h2 className="text-2xl font-extrabold tracking-[-0.035em] text-neutral-950">{title}</h2>
                      <p className="text-neutral-600 leading-relaxed">{text}</p>
                    </div>
                  </div>
                  <p className="border-t border-neutral-950/10 pt-5 text-[11px] font-bold uppercase tracking-[0.16em] text-neutral-600">{note}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={100}>
            <div className="rounded-[1.5rem] bg-neutral-950 text-white p-8 sm:p-10 flex flex-col sm:flex-row gap-6 relative overflow-hidden">
              <div className="absolute inset-0 bg-grid-light" aria-hidden="true" />
              <div className="relative flex flex-col sm:flex-row gap-6">
                <IconBox accent>
                  <Stethoscope size={20} />
                </IconBox>
                <div className="space-y-2">
                  <h2 className="text-2xl font-extrabold tracking-[-0.035em]">Honestidad ante todo</h2>
                  <p className="text-neutral-400 leading-relaxed max-w-3xl">
                    Nuestra prioridad es que veas bien. Si durante el examen notamos señales de cataratas, glaucoma o complicaciones por diabetes o hipertensión, te recomendaremos acudir con un médico oftalmólogo antes de cualquier otra cosa.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="micas" className="scroll-mt-32 py-20 sm:py-24 bg-white border-y border-neutral-950/10">
        <div className={`${container} space-y-14`}>
          <SectionHeading
            eyebrow="Micas"
            title="No todas las micas son iguales"
            text="Te explicamos las diferencias entre cada gama para que elijas con información."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
            {micaRanges.map(({ name, text, recommended }, i) => (
              <Reveal key={name} delay={i * 120} className="h-full">
                <article
                  className={`relative flex h-full flex-col justify-between overflow-hidden rounded-[1.5rem] p-8 ${
                    recommended ? "bg-neutral-950 text-white" : "border border-neutral-950/10 bg-[#f5f3ee]"
                  }`}
                >
                  {recommended && (
                    <span className="absolute top-0 right-0 rounded-bl-xl bg-red-600 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white">
                      Recomendada
                    </span>
                  )}
                  <div className="space-y-5">
                    <span className={`text-xs font-bold uppercase tracking-[0.18em] ${recommended ? "text-red-500" : "text-neutral-600"}`}>
                      Gama 0{i + 1}
                    </span>
                    <h3 className="text-3xl font-extrabold tracking-[-0.04em]">{name}</h3>
                    <p className={`leading-relaxed ${recommended ? "text-neutral-300" : "text-neutral-600"}`}>{text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="pt-6 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-neutral-950/10 pb-6">
              <h3 className="text-2xl font-extrabold tracking-[-0.035em] text-neutral-950">Diseños según tu necesidad</h3>
              <p className="text-sm text-neutral-600 max-w-md">
                El diseño correcto depende de tu edad y graduación. En el examen te decimos cuál te conviene.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {lensDesigns.map(({ icon: Icon, name, text }, i) => (
                <Reveal key={name} delay={i * 100}>
                  <article className="h-full rounded-[1.25rem] border border-neutral-950/10 bg-[#f5f3ee] p-6 space-y-4">
                    <IconBox>
                      <Icon size={18} />
                    </IconBox>
                    <h4 className="text-lg font-extrabold tracking-[-0.025em] text-neutral-950">{name}</h4>
                    <p className="text-sm text-neutral-600 leading-relaxed">{text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="tratamientos" className="scroll-mt-32 py-20 sm:py-24 bg-grid-dark">
        <div className={`${container} space-y-12`}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
            <SectionHeading
              eyebrow="Tratamientos"
              title="Micas y tratamientos con respaldo"
              text="Marcas de laboratorio reconocidas internacionalmente y laboratorios locales de Mérida."
            />
          </div>

          <Reveal>
            <div className="rounded-[1.25rem] border border-neutral-950/10 bg-white px-6 py-6 sm:px-10 sm:py-7">
              <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:justify-between">
                {micaBrands.map((brand) => (
                  <Image
                    key={brand.name}
                    src={brand.logo}
                    alt={brand.name}
                    width={Math.round(brand.width)}
                    height={Math.round(brand.height)}
                    style={{ aspectRatio: `${brand.width} / ${brand.height}`, width: "auto", height: "auto" }}
                    className="max-h-9 max-w-24 sm:max-h-10 sm:max-w-32 object-contain"
                  />
                ))}
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {treatments.map(({ icon: Icon, name, text, brochure }) => (
              <article key={name} className="flex h-full flex-col justify-between gap-8 rounded-[1.25rem] border border-neutral-950/10 bg-white p-6">
                <div className="space-y-4">
                  <IconBox>
                    <Icon size={17} />
                  </IconBox>
                  <h3 className="text-lg font-extrabold tracking-[-0.025em] text-neutral-950">{name}</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">{text}</p>
                </div>
                {brochure && (
                  <a
                    href={brochure}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit items-center gap-2 rounded-full bg-red-600 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-red-700"
                  >
                    <Eye size={15} />
                    Ver folleto
                  </a>
                )}
              </article>
            ))}
          </div>

          <Reveal delay={100}>
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-neutral-950/10 pb-5">
                <h3 className="text-2xl font-extrabold tracking-[-0.035em] text-neutral-950">Conócelas en video</h3>
                <p className="text-sm text-neutral-500 max-w-md">
                  Material oficial de Kodak Lens y Crizal · Essilor.
                </p>
              </div>
              <BrandVideos />
            </div>
          </Reveal>

          <div className="rounded-[1.5rem] border border-neutral-950/10 bg-white p-8 sm:p-10 space-y-7">
            <div className="flex items-start gap-5">
              <IconBox>
                <ClipboardCheck size={20} />
              </IconBox>
              <div className="space-y-2">
                <h3 className="text-2xl font-extrabold tracking-[-0.035em] text-neutral-950">Antes de irte, revisamos el ajuste</h3>
                <p className="text-sm text-neutral-600 max-w-2xl">
                  Al entregarte tus lentes verificamos cada punto para que la mica trabaje como debe.
                </p>
              </div>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
              {deliveryChecks.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-neutral-700">
                  <Check size={16} className="text-red-600 shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="preguntas" className="scroll-mt-32 py-20 sm:py-24 bg-white border-t border-neutral-950/10">
        <div className={`${container} grid grid-cols-1 lg:grid-cols-12 gap-10`}>
          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-36 rounded-[1.5rem] border border-neutral-950/10 bg-[#f5f3ee] p-8 space-y-5">
              <IconBox>
                <Ruler size={20} />
              </IconBox>
              <h2 className="text-2xl font-extrabold tracking-[-0.035em] text-neutral-950">
                ¿Sabías que tus lentes deben tener una inclinación?
              </h2>
              <p className="text-neutral-600 leading-relaxed">
                Se llama <strong className="text-neutral-950 font-bold">ángulo pantoscópico</strong>: una ligera inclinación del armazón, de alrededor de 15 grados, que junto con la altura y distancia correctas permite que la mica trabaje como debe. Es clave para leer cómodamente con lentes progresivos.
              </p>
              <p className="text-neutral-600 leading-relaxed">
                Por eso, después de colocar tus micas, ajustamos el armazón. Pregúntanos en tu visita.
              </p>
            </div>
          </aside>

          <div className="lg:col-span-7 space-y-8">
            <SectionHeading eyebrow="Dudas comunes" title="Preguntas frecuentes" />
            <div className="border-t border-neutral-950">
              {faqs.map(({ q, a }) => (
                <details key={q} className="group border-b border-neutral-950/10">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-lg font-bold text-neutral-950 transition-colors hover:text-red-600 [&::-webkit-details-marker]:hidden">
                    {q}
                    <Plus size={20} className="mt-1 shrink-0 text-neutral-400 transition-transform group-open:rotate-45" />
                  </summary>
                  <p className="pb-6 pr-10 text-neutral-600 leading-relaxed">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="¿Tienes dudas sobre tu vista o tus lentes?"
        text="Visítanos en Plaza Dorada o escríbenos por WhatsApp. Te orientamos sin compromiso."
        message="Hola, quisiera consultar información sobre sus servicios ópticos en Plaza Dorada."
        location="servicios_page"
      />

    </div>
  );
}
