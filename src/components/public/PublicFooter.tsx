"use client";

import Link from "next/link";
import { Lock, MapPin, Phone, Mail } from "lucide-react";
import { PRACTITIONER } from "@/config/practitioner";

interface PublicFooterProps {
  onOpenCookieSettings?: () => void;
}

export function PublicFooter({ onOpenCookieSettings }: PublicFooterProps) {
  return (
    <footer className="border-t border-stone-border bg-forest-dark text-stone-canvas/85 pb-24 md:pb-12">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-2xl font-normal text-stone-canvas">
              {PRACTITIONER.fullName}
            </p>
            <p className="mt-1 text-sm text-linen">{PRACTITIONER.title}</p>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-stone-canvas/75">
              {PRACTITIONER.subtitle}. Thérapie manuelle mécaniste et causale à{" "}
              {PRACTITIONER.city}.
            </p>
            <div className="mt-5 space-y-2 text-xs text-stone-canvas/80">
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-linen" aria-hidden="true" />
                {PRACTITIONER.fullAddress}
              </p>
              <a
                href={PRACTITIONER.phoneHref}
                className="flex items-center gap-2 hover:text-stone-canvas"
              >
                <Phone className="h-3.5 w-3.5 text-linen" aria-hidden="true" />
                {PRACTITIONER.phoneDisplay}
              </a>
              <a
                href={`mailto:${PRACTITIONER.email}`}
                className="flex items-center gap-2 hover:text-stone-canvas"
              >
                <Mail className="h-3.5 w-3.5 text-linen" aria-hidden="true" />
                {PRACTITIONER.email}
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold tracking-wider text-linen uppercase">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-xs">
              <li>
                <a href="#motifs" className="hover:text-stone-canvas">
                  Pour quoi consulter ?
                </a>
              </li>
              <li>
                <a href="#methode" className="hover:text-stone-canvas">
                  La méthode en 3 étapes
                </a>
              </li>
              <li>
                <a href="#etiopathie" className="hover:text-stone-canvas">
                  Qu&apos;est-ce que l&apos;étiopathie ?
                </a>
              </li>
              <li>
                <a href="#tarifs" className="hover:text-stone-canvas">
                  Consultations &amp; Tarifs
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-stone-canvas">
                  Questions fréquentes
                </a>
              </li>
              <li>
                <a href="#rendez-vous" className="hover:text-stone-canvas">
                  Prendre rendez-vous
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold tracking-wider text-linen uppercase">
              Zone d&apos;exercice — {PRACTITIONER.department}
            </h2>
            <p className="mt-4 text-xs leading-relaxed text-stone-canvas/75">
              Le cabinet accueille les patients de{" "}
              <strong className="text-stone-canvas">{PRACTITIONER.city}</strong> et
              des communes voisines : {PRACTITIONER.nearbyCities.join(", ")}.
            </p>
            <p className="mt-4 text-[11px] leading-relaxed text-stone-canvas/60">
              L&apos;étiopathie est une thérapie manuelle complémentaire qui ne se
              substitue pas à une consultation médicale ou à un traitement prescrit par
              votre médecin.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-stone-canvas/15 pt-7 text-xs text-stone-canvas/65 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>© 2026 {PRACTITIONER.fullName} — Tous droits réservés</span>
            <Link
              href="/mentions-legales"
              className="hover:text-stone-canvas underline-offset-4 hover:underline"
            >
              Mentions légales
            </Link>
            <Link
              href="/confidentialite"
              className="hover:text-stone-canvas underline-offset-4 hover:underline"
            >
              Confidentialité &amp; Données de santé
            </Link>
            {onOpenCookieSettings && (
              <button
                type="button"
                onClick={onOpenCookieSettings}
                className="hover:text-stone-canvas underline-offset-4 hover:underline"
              >
                Gérer les cookies
              </button>
            )}
          </div>

          <Link
            href="/gestion"
            className="inline-flex items-center gap-1.5 rounded-full border border-stone-canvas/20 bg-stone-canvas/5 px-3.5 py-1.5 text-xs font-medium text-stone-canvas/85 transition-colors hover:border-linen hover:bg-stone-canvas/10 hover:text-stone-canvas"
          >
            <Lock className="h-3 w-3 text-linen" aria-hidden="true" />
            <span>Espace Praticien</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
