"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { trackEvent, type EventName } from "@/lib/analytics";

type SharedProps = {
  eventName: EventName;
  eventParams?: Record<string, unknown>;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
};

export function TrackedLink({
  href,
  eventName,
  eventParams,
  className,
  children,
  ariaLabel,
}: SharedProps & { href: string }) {
  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      className={className}
      onClick={() => trackEvent(eventName, eventParams)}
    >
      {children}
    </Link>
  );
}

export function TrackedAnchor({
  href,
  eventName,
  eventParams,
  className,
  children,
  ariaLabel,
  target,
  rel,
}: SharedProps & {
  href: string;
  target?: string;
  rel?: string;
}) {
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      className={className}
      target={target}
      rel={rel}
      onClick={() => trackEvent(eventName, eventParams)}
    >
      {children}
    </a>
  );
}
