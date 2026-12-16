"use client";

import { useEffect, useRef, useState } from "react";

const brandVideos = [
  { brand: "Kodak Lens", label: "Esto lo cambia todo", src: "/videos/kodak-esto-cambia-todo.mp4", poster: "/images/videos/poster-kodak-esto-cambia-todo.jpg" },
  { brand: "Kodak Lens", label: "Vision First Infinite", src: "/videos/kodak-infinite.mp4", poster: "/images/videos/poster-kodak-infinite.jpg" },
  { brand: "Crizal · Essilor", label: "Resisten casi todos los tests", src: "/videos/crizal.mp4", poster: "/images/videos/poster-crizal.jpg" },
];

export default function BrandVideos() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || prefersReducedMotion) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        videoRefs.current.forEach((video) => {
          if (!video) return;
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  return (
    <div ref={containerRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {brandVideos.map((v, i) => (
        <figure key={v.src} className="rounded-[1.25rem] border border-neutral-950/10 bg-white p-3 space-y-3">
          <video
            ref={(el) => {
              if (el) el.muted = true;
              videoRefs.current[i] = el;
            }}
            muted
            loop
            playsInline
            controls={prefersReducedMotion}
            preload="metadata"
            poster={v.poster}
            className="w-full aspect-video rounded-xl bg-neutral-950"
          >
            <source src={v.src} type="video/mp4" />
          </video>
          <figcaption className="px-1 pb-1">
            <span className="block text-sm font-bold text-neutral-950">{v.brand}</span>
            <span className="block text-xs text-neutral-500">{v.label}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
