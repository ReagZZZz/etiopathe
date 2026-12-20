import { PRACTITIONER } from "@/config/practitioner";
import { FAQ_ITEMS, PRICING_TIERS } from "@/data/site-content";

export function JsonLdSchema() {
  const medicalBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["MedicalBusiness", "LocalBusiness"],
    "@id": `${PRACTITIONER.siteUrl}/#cabinet`,
    name: `Cabinet d'Étiopathie — ${PRACTITIONER.fullName}`,
    description: `Cabinet d'étiopathie à ${PRACTITIONER.city}. ${PRACTITIONER.fullName}, ${PRACTITIONER.subtitle}. Thérapie manuelle mécaniste et causale pour nourrissons, enfants, adultes, femmes enceintes, sportifs et seniors.`,
    url: PRACTITIONER.siteUrl,
    telephone: "+33240893412",
    email: PRACTITIONER.email,
    image: `${PRACTITIONER.siteUrl}/images/cabinet-hero.jpg`,
    priceRange: "50€ - 65€",
    currenciesAccepted: "EUR",
    paymentAccepted: "Carte bancaire, Chèque, Espèces",
    address: {
      "@type": "PostalAddress",
      streetAddress: PRACTITIONER.addressLine1,
      addressLocality: PRACTITIONER.city,
      postalCode: PRACTITIONER.postalCode,
      addressRegion: PRACTITIONER.region,
      addressCountry: "FR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: PRACTITIONER.coordinates.lat,
      longitude: PRACTITIONER.coordinates.lng,
    },
    areaServed: [
      PRACTITIONER.city,
      ...PRACTITIONER.nearbyCities,
    ].map((city) => ({ "@type": "City", name: city })),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Thursday"],
        opens: "08:30",
        closes: "19:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Wednesday",
        opens: "09:00",
        closes: "18:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Friday",
        opens: "08:30",
        closes: "19:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "09:00",
        closes: "13:00",
      },
    ],
    founder: {
      "@type": "Person",
      name: PRACTITIONER.fullName,
      jobTitle: PRACTITIONER.title,
      alumniOf: PRACTITIONER.faculty,
      memberOf: {
        "@type": "Organization",
        name: "Registre National des Étiopathes (RNE)",
      },
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Consultations d'étiopathie",
      itemListElement: PRICING_TIERS.map((tier) => ({
        "@type": "Offer",
        name: tier.name,
        description: tier.description,
        price: tier.price,
        priceCurrency: "EUR",
      })),
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(medicalBusinessSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
    </>
  );
}
