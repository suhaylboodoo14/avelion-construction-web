/**
 * JSON-LD schema generators for Avelion pages.
 *
 * Usage in a Server Component:
 *   <script
 *     type="application/ld+json"
 *     dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema()) }}
 *   />
 *
 * Multiple schemas on one page — wrap in an array or output multiple <script> tags.
 */

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.avelion.mu";

// ─── Organization ─────────────────────────────────────────────────────────────

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Avelion Construction Supply Ltd",
    alternateName: "Avelion",
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/og-default.jpg`,
      width: 1200,
      height: 630,
    },
    description:
      "International construction materials trading company registered in Mauritius. 15 product categories, 46 factory partners, one principal trading company.",
    foundingLocation: {
      "@type": "Place",
      addressCountry: "MU",
      name: "Republic of Mauritius",
    },
    areaServed: [
      "East Africa",
      "Gulf Cooperation Council",
      "Indian Ocean",
      "South Asia",
      "Europe",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      email: "contact@avelion.mu",
      contactType: "customer service",
      availableLanguage: "English",
    },
    address: {
      "@type": "PostalAddress",
      addressCountry: "MU",
      addressRegion: "Republic of Mauritius",
    },
    sameAs: [`${SITE_URL}`],
  };
}

// ─── Product category ─────────────────────────────────────────────────────────

interface ProductCategoryInput {
  name: string;
  description: string;
  slug: string;
  /** e.g. "SASO, KEBS, CE" */
  certifications?: string[];
}

export function productCategorySchema(category: ProductCategoryInput) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: category.name,
    description: category.description,
    url: `${SITE_URL}/products/${category.slug}`,
    brand: {
      "@type": "Organization",
      name: "Avelion Construction Supply Ltd",
    },
    offers: {
      "@type": "Offer",
      seller: {
        "@type": "Organization",
        name: "Avelion Construction Supply Ltd",
      },
      priceCurrency: "USD",
      priceSpecification: {
        "@type": "PriceSpecification",
        priceCurrency: "USD",
        description: "FOB pricing — contact Avelion for indicative quotation",
      },
      availability: "https://schema.org/InStock",
    },
    ...(category.certifications?.length && {
      hasCertification: category.certifications.map((cert) => ({
        "@type": "Certification",
        name: cert,
      })),
    }),
  };
}

// ─── Breadcrumb ───────────────────────────────────────────────────────────────

interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.label,
      ...(item.href && { item: `${SITE_URL}${item.href}` }),
    })),
  };
}

// ─── FAQ ─────────────────────────────────────────────────────────────────────

interface FaqItem {
  question: string;
  answer: string;
}

export function faqSchema(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
