"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Cookie, X } from "lucide-react";

const COOKIE_KEY = "etiopathe_cookie_consent_v1";
const emptySubscribe = () => () => {};

interface CookiePrefs {
  necessary: true;
  analytics: boolean;
  maps: boolean;
  decidedAt: string;
}

interface CookieBannerProps {
  forceOpen?: boolean;
  onCloseForce?: () => void;
}

function readStoredPrefs(): CookiePrefs | null {
  try {
    const saved = window.localStorage.getItem(COOKIE_KEY);
    if (!saved) return null;
    return JSON.parse(saved) as CookiePrefs;
  } catch {
    return null;
  }
}

export function CookieBanner(props: CookieBannerProps) {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  if (!isClient) return null;
  return <CookieBannerClient {...props} />;
}

function CookieBannerClient({ forceOpen, onCloseForce }: CookieBannerProps) {
  const [initial] = useState<CookiePrefs | null>(() => readStoredPrefs());
  const [dismissed, setDismissed] = useState<boolean>(() => Boolean(initial));
  const [customize, setCustomize] = useState(false);
  const [analytics, setAnalytics] = useState<boolean>(() =>
    Boolean(initial?.analytics)
  );
  const [maps, setMaps] = useState<boolean>(() =>
    initial ? Boolean(initial.maps) : true
  );

  const visible = !dismissed || Boolean(forceOpen);
  const showCustomize = customize || Boolean(forceOpen);

  const savePrefs = (nextAnalytics: boolean, nextMaps: boolean) => {
    const prefs: CookiePrefs = {
      necessary: true,
      analytics: nextAnalytics,
      maps: nextMaps,
      decidedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(COOKIE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore
    }
    setAnalytics(nextAnalytics);
    setMaps(nextMaps);
    setDismissed(true);
    setCustomize(false);
    onCloseForce?.();
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Gestion des cookies"
      className="fixed right-4 bottom-20 left-4 z-50 mx-auto max-w-xl rounded-2xl border border-stone-border bg-stone-surface p-5 shadow-xl md:bottom-6 md:left-6 md:mx-0"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-ink">
          <Cookie className="h-4 w-4 text-forest" aria-hidden="true" />
          <span>Gestion des cookies &amp; vie privée</span>
        </div>
        <button
          type="button"
          onClick={() => savePrefs(false, true)}
          aria-label="Continuer sans accepter les cookies optionnels"
          className="rounded-lg p-1 text-ink-muted hover:bg-stone-muted hover:text-ink"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <p className="mt-2 text-xs leading-relaxed text-ink-muted">
        Ce site utilise uniquement des traceurs techniques essentiels à son bon
        fonctionnement (aucun traceur publicitaire). Vous pouvez personnaliser vos
        préférences ou consulter notre{" "}
        <Link href="/confidentialite" className="font-medium text-forest underline">
          politique de confidentialité
        </Link>
        .
      </p>

      {showCustomize && (
        <div className="mt-4 space-y-2.5 rounded-xl border border-stone-border bg-stone-canvas p-3.5 text-xs">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-ink">Cookies essentiels</p>
              <p className="text-ink-muted">Sécurité, préférences et fonctionnement</p>
            </div>
            <span className="font-mono text-[11px] text-forest">Toujours actif</span>
          </div>
          <label className="flex items-center justify-between border-t border-stone-border pt-2.5 cursor-pointer">
            <div>
              <p className="font-semibold text-ink">Carte interactive OpenStreetMap</p>
              <p className="text-ink-muted">Affichage de la localisation du cabinet</p>
            </div>
            <input
              type="checkbox"
              checked={maps}
              onChange={(e) => setMaps(e.target.checked)}
              className="h-4 w-4 accent-forest"
            />
          </label>
          <label className="flex items-center justify-between border-t border-stone-border pt-2.5 cursor-pointer">
            <div>
              <p className="font-semibold text-ink">Mesure d&apos;audience anonymisée</p>
              <p className="text-ink-muted">Statistiques globales de fréquentation</p>
            </div>
            <input
              type="checkbox"
              checked={analytics}
              onChange={(e) => setAnalytics(e.target.checked)}
              className="h-4 w-4 accent-forest"
            />
          </label>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
        {!showCustomize ? (
          <>
            <button
              type="button"
              onClick={() => setCustomize(true)}
              className="rounded-full border border-stone-border px-3.5 py-1.5 text-xs font-medium text-ink-muted hover:text-ink"
            >
              Personnaliser
            </button>
            <button
              type="button"
              onClick={() => savePrefs(false, true)}
              className="rounded-full border border-stone-border bg-stone-canvas px-3.5 py-1.5 text-xs font-semibold text-ink hover:bg-stone-muted"
            >
              Tout refuser
            </button>
            <button
              type="button"
              onClick={() => savePrefs(true, true)}
              className="rounded-full bg-forest px-4 py-1.5 text-xs font-semibold text-stone-canvas hover:bg-forest-dark"
            >
              Accepter
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => savePrefs(analytics, maps)}
            className="rounded-full bg-forest px-4 py-1.5 text-xs font-semibold text-stone-canvas hover:bg-forest-dark"
          >
            Enregistrer mes choix
          </button>
        )}
      </div>
    </div>
  );
}
