"use client";

import type { ReactNode } from "react";
import { trackEvent, type TrackingEventName } from "@/lib/analytics";

export function TrackedExternalLink({
  href,
  event,
  location,
  className,
  children,
  target,
  rel,
}: {
  href: string;
  event: TrackingEventName;
  location: string;
  className?: string;
  children: ReactNode;
  target?: string;
  rel?: string;
}) {
  return (
    <a
      href={href}
      target={target}
      rel={rel}
      onClick={() => trackEvent(event, { location })}
      className={className}
    >
      {children}
    </a>
  );
}
