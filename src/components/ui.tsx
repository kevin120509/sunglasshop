import { AlertCircle } from "lucide-react";

export const WHATSAPP_URL = "https://wa.me/529999874504";

export const btn =
  "inline-flex items-center justify-center gap-2 min-h-12 px-6 py-3 text-sm font-bold uppercase tracking-[0.12em] transition-all rounded-full";
export const btnPrimary = `${btn} bg-red-600 text-white hover:bg-red-700 hover:-translate-y-0.5`;
export const btnWhatsapp = `${btn} bg-emerald-700 text-white hover:bg-emerald-800 hover:-translate-y-0.5`;
export const btnDark = `${btn} bg-neutral-950 text-white hover:bg-neutral-800 hover:-translate-y-0.5`;
export const btnLight = `${btn} bg-white text-neutral-950 hover:bg-neutral-200`;
export const btnOutlineLight = `${btn} border border-white/25 text-white hover:bg-white/10`;
export const btnOutlineDark = `${btn} border border-neutral-300 text-neutral-950 hover:border-neutral-950 hover:bg-white`;

export function Eyebrow({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] ${
        light ? "text-neutral-400" : "text-neutral-600"
      }`}
    >
      <span className="h-px w-9 bg-gold" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  as: Tag = "h2",
  light,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  as?: "h1" | "h2";
  light?: boolean;
}) {
  return (
    <div className="max-w-3xl space-y-5">
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <Tag
        className={`font-extrabold tracking-[-0.045em] text-balance ${
          light ? "text-white" : "text-neutral-950"
        } ${Tag === "h1" ? "text-4xl sm:text-5xl lg:text-6xl" : "text-3xl sm:text-4xl lg:text-5xl"}`}
      >
        {title}
      </Tag>
      {text && <p className={`text-base sm:text-lg leading-relaxed text-pretty ${light ? "text-neutral-400" : "text-neutral-600"}`}>{text}</p>}
    </div>
  );
}

export function IconBox({ children, accent }: { children: React.ReactNode; accent?: boolean }) {
  return (
    <div
      className={`w-11 h-11 flex items-center justify-center shrink-0 rounded-full transition-transform duration-300 group-hover:scale-105 ${
        accent ? "bg-gold text-neutral-950" : "bg-neutral-950 text-white"
      }`}
    >
      {children}
    </div>
  );
}

export function PendingNote({ children, dark }: { children?: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-start gap-1.5 text-[11px] font-mono leading-snug rounded ${
        dark ? "text-yellow-400" : "text-yellow-700"
      }`}
    >
      <AlertCircle size={13} className="shrink-0 mt-px" />
      <span>[PENDIENTE DE VALIDAR CON JUAN{children ? `: ${children}` : ""}]</span>
    </span>
  );
}
