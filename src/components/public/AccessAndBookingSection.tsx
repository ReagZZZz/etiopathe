"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Accessibility,
  CalendarCheck2,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  ShieldAlert,
  TrainFront,
} from "lucide-react";
import { PRACTITIONER } from "@/config/practitioner";
import { CONSULTATION_SPHERES } from "@/data/site-content";
import { appendPublicBookingRequest } from "@/lib/practice-store";
import type { SphereId } from "@/types/practice";
import type { OrientationSelection } from "./OrientationWidget";

interface AccessAndBookingSectionProps {
  preselected: OrientationSelection | null;
}

export function AccessAndBookingSection({
  preselected,
}: AccessAndBookingSectionProps) {
  const [lastPreselected, setLastPreselected] =
    useState<OrientationSelection | null>(preselected);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [profile, setProfile] = useState(preselected?.profile ?? "Adulte");
  const [sphere, setSphere] = useState<SphereId>(
    preselected?.sphere ?? "vertebrale"
  );
  const [reason, setReason] = useState(preselected?.reason ?? "");
  const [preferredSlot, setPreferredSlot] = useState("Matin (8h30 – 12h30)");
  const [message, setMessage] = useState("");
  const [rgpdConsent, setRgpdConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (preselected !== lastPreselected) {
    setLastPreselected(preselected);
    if (preselected) {
      setSphere(preselected.sphere);
      setProfile(preselected.profile);
      setReason(preselected.reason);
      setSubmitted(false);
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim() || !phone.trim() || !email.trim()) {
      setError("Merci de renseigner votre nom, votre téléphone et votre email.");
      return;
    }
    if (!rgpdConsent) {
      setError(
        "Merci de confirmer votre consentement RGPD avant d'envoyer votre demande."
      );
      return;
    }

    appendPublicBookingRequest({
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      profile,
      sphere,
      reason: reason.trim() || "Première consultation d'étiopathie",
      preferredSlot,
      message: message.trim(),
    });

    setSubmitted(true);
    setFullName("");
    setPhone("");
    setEmail("");
    setMessage("");
    setRgpdConsent(false);
  };

  return (
    <section
      id="acces"
      aria-labelledby="acces-title"
      className="scroll-mt-20 bg-stone-canvas py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Access, Map & Hours */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-terracotta uppercase">
                Cabinet &amp; Horaires
              </p>
              <h2
                id="acces-title"
                className="mt-2 font-serif text-3xl font-normal tracking-tight text-ink sm:text-4xl"
              >
                Accès au cabinet d&apos;étiopathie à {PRACTITIONER.city}
              </h2>
            </div>

            {/* Interactive OpenStreetMap Embed */}
            <div className="overflow-hidden rounded-2xl border border-stone-border bg-stone-surface">
              <iframe
                title={`Carte interactive — Cabinet d'étiopathie de ${PRACTITIONER.fullName} à ${PRACTITIONER.city}`}
                src="https://www.openstreetmap.org/export/embed.html?bbox=-1.5680%2C47.2095%2C-1.5535%2C47.2180&layer=mapnik&marker=47.2138%2C-1.5608"
                className="h-56 w-full border-0"
                loading="lazy"
              />
              <div className="p-5">
                <div className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      {PRACTITIONER.addressLine1}, {PRACTITIONER.postalCode}{" "}
                      {PRACTITIONER.city}
                    </p>
                    <p className="text-xs text-ink-muted">
                      {PRACTITIONER.addressLine2}
                    </p>
                  </div>
                </div>

                <ul className="mt-4 space-y-2 border-t border-stone-border pt-4 text-xs text-ink-muted">
                  {PRACTITIONER.transport.map((line, i) => (
                    <li key={line} className="flex items-start gap-2">
                      {i === PRACTITIONER.transport.length - 1 ? (
                        <Accessibility
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest"
                          aria-hidden="true"
                        />
                      ) : (
                        <TrainFront
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-terracotta"
                          aria-hidden="true"
                        />
                      )}
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={`https://www.openstreetmap.org/?mlat=${PRACTITIONER.coordinates.lat}&mlon=${PRACTITIONER.coordinates.lng}#map=17/${PRACTITIONER.coordinates.lat}/${PRACTITIONER.coordinates.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:underline"
                >
                  <span>Ouvrir l&apos;itinéraire</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="rounded-2xl border border-stone-border bg-stone-surface p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                <Clock className="h-4 w-4 text-forest" aria-hidden="true" />
                <span>Horaires d&apos;ouverture (sur rendez-vous)</span>
              </div>
              <dl className="mt-4 divide-y divide-stone-border/70 text-xs">
                {PRACTITIONER.hours.map((h) => (
                  <div
                    key={h.day}
                    className="flex items-center justify-between py-2"
                  >
                    <dt className="font-medium text-ink">{h.day}</dt>
                    <dd
                      className={`font-mono ${
                        h.open ? "text-ink-muted" : "text-terracotta"
                      }`}
                    >
                      {h.slots}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-4 flex flex-col gap-2 border-t border-stone-border pt-4 text-xs">
                <a
                  href={PRACTITIONER.phoneHref}
                  className="inline-flex items-center gap-2 font-semibold text-forest hover:underline"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  {PRACTITIONER.phoneDisplay}
                </a>
                <a
                  href={`mailto:${PRACTITIONER.email}`}
                  className="inline-flex items-center gap-2 text-ink-muted hover:text-forest"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  {PRACTITIONER.email}
                </a>
              </div>
            </div>
          </div>

          {/* RGPD Booking Form */}
          <div
            id="rendez-vous"
            className="scroll-mt-24 rounded-2xl border border-stone-border bg-stone-surface p-6 shadow-sm sm:p-8 lg:col-span-7"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-border pb-6">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-forest uppercase">
                  Contact &amp; Prise de rendez-vous
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-normal text-ink sm:text-3xl">
                  Demander un créneau au cabinet
                </h3>
                <p className="mt-1.5 text-sm text-ink-muted">
                  Réponse rapide sous quelques heures ouvrées. Pour une urgence aiguë du
                  jour, privilégiez l&apos;appel direct au{" "}
                  <a
                    href={PRACTITIONER.phoneHref}
                    className="font-semibold text-forest hover:underline"
                  >
                    {PRACTITIONER.phoneDisplay}
                  </a>
                  .
                </p>
              </div>
            </div>

            {submitted ? (
              <div
                role="status"
                className="mt-8 rounded-2xl border border-forest/25 bg-forest-soft/60 p-6"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-forest" />
                  <div>
                    <h4 className="font-serif text-xl font-medium text-ink">
                      Demande de rendez-vous transmise
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      Merci. Votre demande a bien été enregistrée dans l&apos;agenda du
                      cabinet (visible immédiatement dans l&apos;espace{" "}
                      <Link
                        href="/gestion"
                        className="font-semibold text-forest underline"
                      >
                        /gestion
                      </Link>
                      ). {PRACTITIONER.fullName} vous recontactera pour confirmer
                      l&apos;horaire exact.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-4 rounded-full border border-forest/30 bg-stone-surface px-4 py-2 text-xs font-semibold text-forest hover:bg-stone-canvas"
                    >
                      Envoyer une autre demande
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="rdv-name"
                      className="block text-xs font-semibold text-ink"
                    >
                      Nom et prénom <span className="text-terracotta">*</span>
                    </label>
                    <input
                      id="rdv-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Ex. Marie Dupont"
                      className="mt-1.5 w-full rounded-xl border border-stone-border bg-stone-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest focus:bg-stone-surface focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="rdv-phone"
                      className="block text-xs font-semibold text-ink"
                    >
                      Téléphone <span className="text-terracotta">*</span>
                    </label>
                    <input
                      id="rdv-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="06 00 00 00 00"
                      className="mt-1.5 w-full rounded-xl border border-stone-border bg-stone-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest focus:bg-stone-surface focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="rdv-email"
                      className="block text-xs font-semibold text-ink"
                    >
                      Adresse e-mail <span className="text-terracotta">*</span>
                    </label>
                    <input
                      id="rdv-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="marie.dupont@exemple.fr"
                      className="mt-1.5 w-full rounded-xl border border-stone-border bg-stone-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest focus:bg-stone-surface focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="rdv-profile"
                      className="block text-xs font-semibold text-ink"
                    >
                      Type de consultation
                    </label>
                    <select
                      id="rdv-profile"
                      value={profile}
                      onChange={(e) => setProfile(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-stone-border bg-stone-canvas px-3.5 py-2.5 text-sm text-ink focus:border-forest focus:bg-stone-surface focus:outline-none"
                    >
                      <option value="Adulte">Consultation Adulte (60 € · 45 min)</option>
                      <option value="Nourrisson / Enfant">
                        Nourrisson / Enfant &lt; 12 ans (50 € · 40 min)
                      </option>
                      <option value="Femme enceinte">
                        Suivi Grossesse / Post-partum (60 € · 45 min)
                      </option>
                      <option value="Séance de suivi">
                        Séance de suivi (55 € · 35-40 min)
                      </option>
                      <option value="Urgence / Douleur aiguë">
                        Consultation Urgence / Aiguë (65 € · 45 min)
                      </option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="rdv-sphere"
                      className="block text-xs font-semibold text-ink"
                    >
                      Sphère concernée
                    </label>
                    <select
                      id="rdv-sphere"
                      value={sphere}
                      onChange={(e) => setSphere(e.target.value as SphereId)}
                      className="mt-1.5 w-full rounded-xl border border-stone-border bg-stone-canvas px-3.5 py-2.5 text-sm text-ink focus:border-forest focus:bg-stone-surface focus:outline-none"
                    >
                      {CONSULTATION_SPHERES.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="rdv-slot"
                      className="block text-xs font-semibold text-ink"
                    >
                      Préférence horaire
                    </label>
                    <select
                      id="rdv-slot"
                      value={preferredSlot}
                      onChange={(e) => setPreferredSlot(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-stone-border bg-stone-canvas px-3.5 py-2.5 text-sm text-ink focus:border-forest focus:bg-stone-surface focus:outline-none"
                    >
                      <option value="Matin (8h30 – 12h30)">Matin (8h30 – 12h30)</option>
                      <option value="Début d'après-midi (13h30 – 16h30)">
                        Début d&apos;après-midi (13h30 – 16h30)
                      </option>
                      <option value="Fin de journée (16h30 – 19h30)">
                        Fin de journée (16h30 – 19h30)
                      </option>
                      <option value="Samedi matin (9h – 13h)">
                        Samedi matin (9h – 13h)
                      </option>
                      <option value="Dès que possible (urgence)">
                        Dès que possible (créneau rapide)
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="rdv-reason"
                    className="block text-xs font-semibold text-ink"
                  >
                    Motif succinct
                  </label>
                  <input
                    id="rdv-reason"
                    type="text"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    placeholder="Ex. Lombalgie récente, bilan nourrisson, suivi grossesse..."
                    className="mt-1.5 w-full rounded-xl border border-stone-border bg-stone-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest focus:bg-stone-surface focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="rdv-message"
                    className="block text-xs font-semibold text-ink"
                  >
                    Précisions pratiques (optionnel)
                  </label>
                  <textarea
                    id="rdv-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Disponibilités précises cette semaine..."
                    className="mt-1.5 w-full rounded-xl border border-stone-border bg-stone-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest focus:bg-stone-surface focus:outline-none"
                  />
                </div>

                {/* Health data / HDS notice */}
                <div className="flex items-start gap-2.5 rounded-xl border border-stone-border bg-stone-canvas p-3.5 text-xs text-ink-muted">
                  <ShieldAlert
                    className="mt-0.5 h-4 w-4 shrink-0 text-terracotta"
                    aria-hidden="true"
                  />
                  <p>
                    <strong className="text-ink">Protection de vos données de santé :</strong>{" "}
                    merci de ne pas transmettre de comptes rendus médicaux détaillés via
                    ce formulaire. L&apos;anamnèse complète est recueillie confidentiellement
                    au cabinet (en production, les dossiers patients sont hébergés sur
                    infrastructure certifiée HDS).
                  </p>
                </div>

                <label className="flex items-start gap-3 text-xs text-ink-muted cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rgpdConsent}
                    onChange={(e) => setRgpdConsent(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-stone-border accent-forest"
                  />
                  <span>
                    J&apos;accepte que mes coordonnées soient utilisées uniquement pour
                    traiter ma demande de rendez-vous conformément à la{" "}
                    <Link
                      href="/confidentialite"
                      className="font-medium text-forest underline"
                    >
                      politique de confidentialité
                    </Link>
                    .
                  </span>
                </label>

                {error && (
                  <p
                    role="alert"
                    className="rounded-xl border border-terracotta/40 bg-terracotta-soft px-4 py-2.5 text-xs font-medium text-ink"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-stone-canvas shadow-sm transition-all hover:bg-forest-dark active:scale-[0.99]"
                >
                  <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
                  <span>Envoyer ma demande de rendez-vous</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
