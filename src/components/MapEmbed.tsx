const MAPS_EMBED_SRC =
  "https://www.google.com/maps?q=Sunglass+Shop+Optica+Plaza+Dorada,+M%C3%A9rida,+Yucat%C3%A1n&z=17&output=embed";

export default function MapEmbed({ className = "" }: { className?: string }) {
  return (
    <iframe
      src={MAPS_EMBED_SRC}
      title="Mapa de Sunglass Shop Óptica en Plaza Dorada, Mérida"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
      className={`h-full w-full border-0 ${className}`}
    />
  );
}
