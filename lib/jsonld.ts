import { createElement } from "react";
import { fromSen } from "@/lib/money";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

const CONTEXT = "https://schema.org";
const abs = (url: string) => new URL(url, SITE_URL).href;

// "<" is escaped so admin text can never close the <script> tag early.
export function jsonLdHtml(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function JsonLd({ data }: { data: unknown }) {
  return createElement("script", {
    type: "application/ld+json",
    dangerouslySetInnerHTML: { __html: jsonLdHtml(data) },
  });
}

const brandOrg = () => ({ "@type": "Organization", name: SITE_NAME, url: SITE_URL });

// Owner-confirmed profile URLs. TikTok is used instead of settings.socialTiktok,
// which holds a share link (tracking params) that would list the profile twice.
// shortcut: hard-coded; move to lib/settings.ts if they ever change.
const EXTRA_PROFILES = [
  "https://www.facebook.com/profile.php?id=61592276604462",
  "https://www.tiktok.com/@crazyworkapparel",
];

// Size exchanges only, within 3 days of delivery, unworn, CRAZYWORK pays postage,
// no refunds. Mirrors /shipping-returns.
const returnPolicy = () => ({
  "@type": "MerchantReturnPolicy",
  applicableCountry: "MY",
  returnPolicyCategory: `${CONTEXT}/MerchantReturnFiniteReturnWindow`,
  merchantReturnDays: 3,
  returnMethod: `${CONTEXT}/ReturnByMail`,
  returnFees: `${CONTEXT}/FreeReturn`,
  refundType: `${CONTEXT}/ExchangeRefund`,
  itemCondition: `${CONTEXT}/NewCondition`,
  merchantReturnLink: abs("/shipping-returns"),
});

// Same rule as checkout (lib/orders.ts): subtotal >= threshold ships free.
// Google can't split MY into West/East, so the paid band states the higher fee
// as the most a shopper pays.
function shippingService(s: { shippingWest: number; shippingEast: number; freeShippingThreshold: number }) {
  const band = (orderValue: object, shippingRate: object) => ({
    "@type": "ShippingConditions",
    shippingDestination: { "@type": "DefinedRegion", addressCountry: "MY" },
    orderValue: { "@type": "MonetaryAmount", currency: "MYR", ...orderValue },
    shippingRate: { "@type": "MonetaryAmount", currency: "MYR", ...shippingRate },
  });
  const paid = band(
    { maxValue: fromSen(s.freeShippingThreshold - 1) },
    { maxValue: fromSen(Math.max(s.shippingWest, s.shippingEast)) },
  );
  const free = band({ minValue: fromSen(s.freeShippingThreshold) }, { value: 0 });
  return {
    "@type": "ShippingService",
    shippingConditions: s.freeShippingThreshold > 0 ? [paid, free] : [free],
  };
}

export function organizationJsonLd(s: {
  socialInstagram: string;
  socialEmail: string;
  shippingWest: number;
  shippingEast: number;
  freeShippingThreshold: number;
}) {
  const sameAs = [s.socialInstagram.trim(), ...EXTRA_PROFILES].filter(Boolean);
  return {
    "@context": CONTEXT,
    ...brandOrg(),
    logo: abs("/icon.png"),
    sameAs,
    ...(s.socialEmail ? { email: s.socialEmail } : {}),
    founder: { "@type": "Person", name: "Yuan" },
    foundingDate: "2025",
    hasMerchantReturnPolicy: returnPolicy(),
    hasShippingService: shippingService(s),
  };
}

export function websiteJsonLd() {
  return { "@context": CONTEXT, "@type": "WebSite", name: SITE_NAME, url: SITE_URL };
}

// Google rejects merchant listings priced at 0 (upcoming products are saved at
// RM 0 until priced), so those get no Product markup at all.
export function productJsonLd(p: {
  name: string;
  path: string;
  description: string | null;
  images: string[];
  sku?: string | null;
  priceSen: number;
  inStock: boolean;
}) {
  if (p.priceSen <= 0) return null;
  return {
    "@context": CONTEXT,
    "@type": "Product",
    name: p.name,
    image: p.images.map(abs),
    description: p.description?.replace(/\s+/g, " ").trim() || undefined,
    sku: p.sku || undefined,
    brand: { "@type": "Brand", name: SITE_NAME },
    offers: {
      "@type": "Offer",
      price: (p.priceSen / 100).toFixed(2),
      priceCurrency: "MYR",
      availability: `${CONTEXT}/${p.inStock ? "InStock" : "OutOfStock"}`,
      itemCondition: `${CONTEXT}/NewCondition`,
      url: abs(p.path),
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": CONTEXT,
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

// Listing pages (/shop, /shop/<category>, /drops): the page plus the products it
// lists, in page order. Each item points at its own product page.
export function collectionPageJsonLd(p: {
  name: string;
  path: string;
  description: string;
  items: { name: string; path: string; image?: string | null }[];
}) {
  return {
    "@context": CONTEXT,
    "@type": "CollectionPage",
    name: p.name,
    url: abs(p.path),
    description: p.description,
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: p.items.length,
      itemListElement: p.items.map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        url: abs(item.path),
        image: item.image ? abs(item.image) : undefined,
      })),
    },
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": CONTEXT,
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function blogPostingJsonLd(p: {
  headline: string;
  path: string;
  image?: string | null;
  datePublished?: Date | null;
  dateModified?: Date | null;
}) {
  return {
    "@context": CONTEXT,
    "@type": "BlogPosting",
    headline: p.headline,
    url: abs(p.path),
    mainEntityOfPage: abs(p.path),
    image: p.image ? [abs(p.image)] : undefined,
    datePublished: p.datePublished?.toISOString(),
    dateModified: p.dateModified?.toISOString(),
    author: brandOrg(),
    publisher: { ...brandOrg(), logo: abs("/icon.png") },
  };
}
