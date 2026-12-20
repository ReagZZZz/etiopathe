"use client";

import { useState } from "react";
import { PublicHeader } from "./PublicHeader";
import { HeroSection } from "./HeroSection";
import { OrientationWidget, type OrientationSelection } from "./OrientationWidget";
import { ConsultationSpheres } from "./ConsultationSpheres";
import { MethodSteps } from "./MethodSteps";
import { AboutAndComparison } from "./AboutAndComparison";
import { CredibilityAndReviews } from "./CredibilityAndReviews";
import { PricingSection } from "./PricingSection";
import { FaqAccordion } from "./FaqAccordion";
import { AccessAndBookingSection } from "./AccessAndBookingSection";
import { PublicFooter } from "./PublicFooter";
import { MobileBookingBar } from "./MobileBookingBar";
import { CookieBanner } from "./CookieBanner";

export function PublicHomeClient() {
  const [bookingSelection, setBookingSelection] =
    useState<OrientationSelection | null>(null);
  const [cookieModalOpen, setCookieModalOpen] = useState(false);

  return (
    <>
      <a
        href="#contenu-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-forest focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-stone-canvas"
      >
        Aller au contenu principal
      </a>
      <PublicHeader />
      <main id="contenu-principal">
        <HeroSection />
        <OrientationWidget onSelectForBooking={setBookingSelection} />
        <ConsultationSpheres onSelectForBooking={setBookingSelection} />
        <MethodSteps />
        <AboutAndComparison />
        <CredibilityAndReviews />
        <PricingSection onSelectForBooking={setBookingSelection} />
        <FaqAccordion />
        <AccessAndBookingSection preselected={bookingSelection} />
      </main>
      <PublicFooter onOpenCookieSettings={() => setCookieModalOpen(true)} />
      <MobileBookingBar />
      <CookieBanner
        forceOpen={cookieModalOpen}
        onCloseForce={() => setCookieModalOpen(false)}
      />
    </>
  );
}
