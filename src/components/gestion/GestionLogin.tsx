"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, KeyRound, Lock, ShieldCheck } from "lucide-react";
import { PRACTITIONER } from "@/config/practitioner";

interface GestionLoginProps {
  onAuthenticated: () => void;
}

export function GestionLogin({ onAuthenticated }: GestionLoginProps) {
  const [email, setEmail] = useState<string>(PRACTITIONER.demoCredentials.email);
  const [pin, setPin] = useState<string>(PRACTITIONER.demoCredentials.pin);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !pin.trim()) {
      setError("Veuillez renseigner vos identifiants praticien.");
      return;
    }
    onAuthenticated();
  };

  return (
    <div className="flex min-h-screen flex-col justify-between bg-stone-canvas px-4 py-10 sm:px-6">
      <div className="mx-auto w-full max-w-md">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-medium text-ink-muted hover:text-forest"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Retour au site public du cabinet
        </Link>

        <div className="mt-8 rounded-2xl border border-stone-border bg-stone-surface p-7 shadow-sm sm:p-8">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest text-stone-canvas">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[11px] font-semibold tracking-wider text-terracotta uppercase">
                Logiciel métier · Web App 5.0
              </p>
              <h1 className="font-serif text-2xl font-normal text-ink">
                Espace Praticien
              </h1>
            </div>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-ink-muted">
            Accès réservé à{" "}
            <strong className="text-ink">{PRACTITIONER.fullName}</strong> (
            {PRACTITIONER.title}). Gestion des dossiers patients, analyse causale,
            agenda, notes d&apos;honoraires et Copilote IA.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="block text-xs font-semibold text-ink"
              >
                Identifiant praticien
              </label>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-stone-border bg-stone-canvas px-3.5 py-2.5 text-sm text-ink focus:border-forest focus:bg-stone-surface focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="login-pin"
                className="block text-xs font-semibold text-ink"
              >
                Code d&apos;accès
              </label>
              <input
                id="login-pin"
                type="password"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-stone-border bg-stone-canvas px-3.5 py-2.5 font-mono text-sm text-ink focus:border-forest focus:bg-stone-surface focus:outline-none"
              />
            </div>

            {error && (
              <p role="alert" className="text-xs font-medium text-terracotta">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-stone-canvas shadow-sm transition-colors hover:bg-forest-dark"
            >
              <KeyRound className="h-4 w-4" aria-hidden="true" />
              <span>Ouvrir l&apos;espace /gestion</span>
            </button>
          </form>

          <div className="mt-6 rounded-xl border border-forest/20 bg-forest-soft/50 p-4 text-xs text-ink">
            <div className="flex items-center gap-2 font-semibold text-forest">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>Mode démonstration pré-rempli</span>
            </div>
            <p className="mt-1.5 leading-relaxed text-ink-muted">
              6 dossiers patients fictifs réalistes, un agenda et des notes
              d&apos;honoraires sont préchargés localement dans votre navigateur. En
              production, cet espace requiert un hébergement certifié{" "}
              <strong className="text-ink">HDS</strong> et une authentification forte
              (2FA).
            </p>
          </div>
        </div>
      </div>

      <p className="mt-8 text-center text-[11px] text-ink-muted">
        Cabinet {PRACTITIONER.fullName} · {PRACTITIONER.city} · {PRACTITIONER.rneNumber}
      </p>
    </div>
  );
}
