"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState, type FocusEvent, type KeyboardEvent } from "react";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import type { EmblaOptionsType } from "embla-carousel";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/ui";
import { brands } from "@/lib/brands";
import { trackEvent } from "@/lib/analytics";

function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);

    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  return prefersReducedMotion;
}

export default function BrandCarousel() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isHovering, setIsHovering] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const [isFocusWithinTrack, setIsFocusWithinTrack] = useState(false);

  const emblaOptions = useMemo<EmblaOptionsType>(
    () => ({
      align: "start",
      duration: 25,
      loop: true,
      slidesToScroll: 1,
    }),
    [],
  );
  const autoScrollPlugin = useMemo(
    () =>
      AutoScroll({
        direction: "forward",
        playOnInit: false,
        speed: 1,
        startDelay: 500,
        stopOnFocusIn: false,
        stopOnInteraction: true,
        stopOnMouseEnter: false,
      }),
    [],
  );
  const [emblaRef, emblaApi] = useEmblaCarousel(emblaOptions, [autoScrollPlugin]);

  const shouldAutoplay =
    !prefersReducedMotion && !isHovering && !isInteracting && !isFocusWithinTrack;

  useEffect(() => {
    if (!emblaApi) return;

    let interactionTimeoutId: number | undefined;
    let pointerIsDown = false;

    const clearInteractionTimeout = () => {
      if (interactionTimeoutId === undefined) return;
      window.clearTimeout(interactionTimeoutId);
      interactionTimeoutId = undefined;
    };

    const finishInteraction = () => {
      pointerIsDown = false;
      clearInteractionTimeout();
      setIsInteracting(false);
    };

    const scheduleInteractionEnd = (delay: number) => {
      clearInteractionTimeout();
      interactionTimeoutId = window.setTimeout(finishInteraction, delay);
    };

    const handlePointerDown = () => {
      pointerIsDown = true;
      setIsInteracting(true);
      scheduleInteractionEnd(10000);
    };
    const handlePointerUp = () => {
      pointerIsDown = false;
      scheduleInteractionEnd(700);
    };
    const handleSettle = () => {
      if (!pointerIsDown) finishInteraction();
    };

    emblaApi.on("pointerDown", handlePointerDown);
    emblaApi.on("pointerUp", handlePointerUp);
    emblaApi.on("settle", handleSettle);

    return () => {
      clearInteractionTimeout();
      emblaApi.off("pointerDown", handlePointerDown);
      emblaApi.off("pointerUp", handlePointerUp);
      emblaApi.off("settle", handleSettle);
    };
  }, [emblaApi]);

  useEffect(() => {
    const autoScroll = emblaApi?.plugins().autoScroll;
    if (!autoScroll) return;

    if (shouldAutoplay) {
      autoScroll.play();
    } else {
      autoScroll.stop();
    }
  }, [emblaApi, shouldAutoplay]);

  const scrollCarousel = useCallback(
    (direction: -1 | 1) => {
      if (!emblaApi) return;

      const autoScroll = emblaApi.plugins().autoScroll;
      if (!autoScroll) return;
      const shouldResume = shouldAutoplay && autoScroll.isPlaying();

      autoScroll.stop();
      if (direction < 0) {
        emblaApi.scrollPrev(prefersReducedMotion);
      } else {
        emblaApi.scrollNext(prefersReducedMotion);
      }
      if (shouldResume) autoScroll.play(800);
    },
    [emblaApi, prefersReducedMotion, shouldAutoplay],
  );

  const handleViewportKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollCarousel(-1);
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollCarousel(1);
    }
  };

  const handleViewportBlur = (event: FocusEvent<HTMLDivElement>) => {
    const nextFocusedElement = event.relatedTarget;
    if (!(nextFocusedElement instanceof Node) || !event.currentTarget.contains(nextFocusedElement)) {
      setIsFocusWithinTrack(false);
    }
  };

  return (
    <section
      aria-labelledby="home-brands-title"
      aria-roledescription="carrusel"
      className="border-y border-neutral-950/10 bg-white py-16 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-xl space-y-4">
            <Eyebrow>Marcas en tienda</Eyebrow>
            <h2
              id="home-brands-title"
              className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 text-balance"
            >
              Marcas que puedes venir a probar.
            </h2>
            <p className="text-lg text-neutral-600 leading-relaxed text-pretty">
              Ray-Ban, Oakley, Prada y más. Ven a Plaza Dorada, pruébate los modelos disponibles y elige con asesoría.
            </p>
          </div>

          <Link
            href="/lentes#marcas"
            onClick={() => trackEvent("view_products", { location: "home_brands_cta" })}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-neutral-900 px-5 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-neutral-700"
          >
            Ver marcas <ArrowRight size={16} />
          </Link>
        </div>

        <div
          ref={emblaRef}
          role="group"
          tabIndex={0}
          onKeyDown={handleViewportKeyDown}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
          onFocus={() => setIsFocusWithinTrack(true)}
          onBlur={handleViewportBlur}
          aria-label="Marcas disponibles"
          aria-describedby="brand-carousel-hint"
          aria-keyshortcuts="ArrowLeft ArrowRight"
          className="overflow-hidden py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600"
        >
          <div className="flex [touch-action:pan-y_pinch-zoom]">
            {brands.map((brand, index) => (
              <div
                key={brand.name}
                role="group"
                aria-roledescription="diapositiva"
                aria-label={`${index + 1} de ${brands.length}`}
                className="mr-4 w-[9.5rem] min-w-0 flex-[0_0_auto] sm:w-44 lg:w-48"
              >
                <Link
                  href="/lentes#marcas"
                  onClick={() =>
                    trackEvent("view_products", {
                      location: "home_brand_carousel",
                      brand: brand.name,
                    })
                  }
                  className="group flex h-40 flex-col rounded-[1.25rem] border border-neutral-950/10 bg-[#f9f5eb] p-5 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-neutral-900 hover:shadow-xl hover:shadow-neutral-950/8"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-600 transition-colors group-hover:text-red-600">
                    En tienda
                  </span>
                  <span className="flex flex-1 items-center justify-center py-4">
                    <Image
                      src={brand.logo}
                      alt=""
                      width={Math.round(brand.width)}
                      height={Math.round(brand.height)}
                      style={{ aspectRatio: `${brand.width} / ${brand.height}`, width: "auto", height: "auto" }}
                      className="max-h-10 max-w-full object-contain transition-transform duration-200 group-hover:scale-105"
                    />
                  </span>
                  <span className="flex items-center justify-between gap-3 text-sm font-semibold text-neutral-900">
                    <span className="truncate">{brand.name}</span>
                    <ArrowRight
                      size={15}
                      className="shrink-0 text-neutral-400 transition-[transform,color] duration-200 group-hover:translate-x-0.5 group-hover:text-red-600"
                    />
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>

        <p id="brand-carousel-hint" className="text-xs font-medium uppercase tracking-wider text-neutral-600">
          Se desplaza continuamente y se pausa al interactuar. Modelos sujetos a disponibilidad física en tienda.
        </p>
      </div>
    </section>
  );
}
