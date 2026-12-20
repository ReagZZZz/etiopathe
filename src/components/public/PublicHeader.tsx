"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Phone, X, Calendar } from "lucide-react";
import { PRACTITIONER } from "@/config/practitioner";

const NAV_LINKS = [
  { href: "#motifs", label: "Pour quoi consulter ?" },
  { href: "#methode", label: "La méthode" },
  { href: "#etiopathie", label: "L'étiopathie" },
  { href: "#tarifs", label: "Tarifs" },
  { href: "#faq", label: "FAQ" },
  { href: "#acces", label: "Accès" },
];

export function PublicHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-stone-border/80 bg-stone-canvas/90 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 focus-visible:rounded-md"
          aria-label={`Accueil — ${PRACTITIONER.fullName}, Étiopathe à ${PRACTITIONER.city}`}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-forest/20 bg-forest text-sm font-serif font-medium tracking-wider text-stone-canvas transition-colors group-hover:bg-forest-dark">
            CM
          </span>
          <div className="flex flex-col">
            <span className="font-serif text-lg leading-tight font-medium tracking-tight text-ink">
              {PRACTITIONER.fullName}
            </span>
            <span className="text-xs tracking-wide text-ink-muted">
              Étiopathe D.E. · {PRACTITIONER.city}
            </span>
          </div>
        </Link>

        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-5 xl:gap-7 lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-ink-muted transition-colors hover:text-forest"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex shrink-0">
          <a
            href={PRACTITIONER.phoneHref}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium text-ink-muted transition-colors hover:bg-stone-muted hover:text-ink"
          >
            <Phone className="h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
            <span>{PRACTITIONER.phoneDisplay}</span>
          </a>
          <a
            href="#rendez-vous"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-forest px-5 py-2.5 text-sm font-medium text-stone-canvas shadow-sm transition-all hover:bg-forest-dark active:scale-[0.99]"
          >
            <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Prendre rendez-vous</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-stone-border bg-stone-surface text-ink lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav"
          className="border-t border-stone-border bg-stone-surface px-4 py-5 lg:hidden"
        >
          <nav aria-label="Navigation mobile" className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-base font-medium text-ink transition-colors hover:bg-stone-muted"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2.5 border-t border-stone-border pt-4">
              <a
                href={PRACTITIONER.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-stone-border px-4 py-2.5 text-sm font-medium text-ink"
              >
                <Phone className="h-4 w-4 text-forest" />
                Appeler le cabinet : {PRACTITIONER.phoneDisplay}
              </a>
              <a
                href="#rendez-vous"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-4 py-2.5 text-sm font-medium text-stone-canvas"
              >
                <Calendar className="h-4 w-4" />
                Prendre rendez-vous
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
