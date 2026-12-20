"use client";

import { Calendar, Phone } from "lucide-react";
import { PRACTITIONER } from "@/config/practitioner";

export function MobileBookingBar() {
  return (
    <div
      role="region"
      aria-label="Actions rapides de rendez-vous"
      className="fixed right-0 bottom-0 left-0 z-30 border-t border-stone-border bg-stone-surface/95 px-4 py-3 shadow-[0_-8px_24px_-12px_rgba(28,35,33,0.18)] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto flex max-w-md items-center gap-2.5">
        <a
          href={PRACTITIONER.phoneHref}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-stone-border bg-stone-canvas px-4 py-2.5 text-xs font-semibold text-ink"
        >
          <Phone className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
          <span>Appeler</span>
        </a>
        <a
          href="#rendez-vous"
          className="inline-flex flex-[1.6] items-center justify-center gap-2 rounded-full bg-forest px-4 py-2.5 text-xs font-semibold text-stone-canvas"
        >
          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Prendre rendez-vous</span>
        </a>
      </div>
    </div>
  );
}
