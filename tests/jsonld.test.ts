import { describe, expect, test } from "vitest";
import {
  blogPostingJsonLd,
  breadcrumbJsonLd,
  collectionPageJsonLd,
  faqJsonLd,
  jsonLdHtml,
  organizationJsonLd,
  productJsonLd,
} from "@/lib/jsonld";
import { SITE_URL } from "@/lib/seo";

const product = {
  name: "Crazywork Muscle Tee",
  path: "/product/muscle-tee",
  description: "Built for training,\n\nshaped for presence.",
  images: ["https://pub-x.r2.dev/uploads/a.webp", "/images/products/tee-1.svg"],
  priceSen: 9900,
  inStock: true,
};

describe("jsonLdHtml", () => {
  test('escapes "<" so admin text cannot close the script tag', () => {
    const html = jsonLdHtml({ name: "</script><script>alert(1)</script>" });
    expect(html).not.toContain("<");
    expect(html).toContain("\\u003c/script>");
    expect(JSON.parse(html).name).toBe("</script><script>alert(1)</script>");
  });
});

describe("productJsonLd", () => {
  test("builds Product + Offer in MYR with absolute URLs", () => {
    const ld = productJsonLd({ ...product, sku: "CW-MT-01" })!;
    expect(ld["@type"]).toBe("Product");
    expect(ld.brand).toEqual({ "@type": "Brand", name: "CRAZYWORK" });
    expect(ld.sku).toBe("CW-MT-01");
    expect(ld.description).toBe("Built for training, shaped for presence.");
    expect(ld.image).toEqual([
      "https://pub-x.r2.dev/uploads/a.webp",
      `${SITE_URL}/images/products/tee-1.svg`,
    ]);
    expect(ld.offers).toEqual({
      "@type": "Offer",
      price: "99.00",
      priceCurrency: "MYR",
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      url: `${SITE_URL}/product/muscle-tee`,
    });
  });

  test("marks out-of-stock products OutOfStock", () => {
    const ld = productJsonLd({ ...product, inStock: false })!;
    expect(ld.offers.availability).toBe("https://schema.org/OutOfStock");
  });

  test("skips the markup entirely when the price is 0 or less", () => {
    expect(productJsonLd({ ...product, priceSen: 0 })).toBeNull();
    expect(productJsonLd({ ...product, priceSen: -100 })).toBeNull();
  });

  test("leaves out an empty sku and description", () => {
    const ld = JSON.parse(jsonLdHtml(productJsonLd({ ...product, description: null })));
    expect(ld).not.toHaveProperty("sku");
    expect(ld).not.toHaveProperty("description");
  });
});

describe("organizationJsonLd", () => {
  const FB = "https://www.facebook.com/profile.php?id=61592276604462";
  const TIKTOK = "https://www.tiktok.com/@crazyworkapparel";
  const org = {
    socialInstagram: "https://instagram.com/crazywork.my",
    socialEmail: "contact@crazywork.store",
    shippingWest: 800,
    shippingEast: 1500,
    freeShippingThreshold: 29900,
  };

  test("adds the set social links, Facebook and TikTok, founder and founding date", () => {
    expect(organizationJsonLd(org)).toMatchObject({
      "@type": "Organization",
      name: "CRAZYWORK",
      url: SITE_URL,
      logo: `${SITE_URL}/icon.png`,
      sameAs: ["https://instagram.com/crazywork.my", FB, TIKTOK],
      email: "contact@crazywork.store",
      founder: { "@type": "Person", name: "Yuan" },
      foundingDate: "2025",
    });
  });

  test("skips an unset Instagram and omits an unset email", () => {
    const ld = organizationJsonLd({ ...org, socialInstagram: "", socialEmail: "" });
    expect(ld.sameAs).toEqual([FB, TIKTOK]);
    expect(ld).not.toHaveProperty("email");
  });

  test("states the 3-day, free, exchange-only return policy for Malaysia", () => {
    expect(organizationJsonLd(org).hasMerchantReturnPolicy).toEqual({
      "@type": "MerchantReturnPolicy",
      applicableCountry: "MY",
      returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
      merchantReturnDays: 3,
      returnMethod: "https://schema.org/ReturnByMail",
      returnFees: "https://schema.org/FreeReturn",
      refundType: "https://schema.org/ExchangeRefund",
      itemCondition: "https://schema.org/NewCondition",
      merchantReturnLink: `${SITE_URL}/shipping-returns`,
    });
  });

  test("ships free from the threshold (as checkout does), else up to the higher fee", () => {
    const [paid, free] = organizationJsonLd(org).hasShippingService.shippingConditions;
    expect(paid).toMatchObject({
      shippingDestination: { "@type": "DefinedRegion", addressCountry: "MY" },
      orderValue: { currency: "MYR", maxValue: 298.99 },
      shippingRate: { currency: "MYR", maxValue: 15 },
    });
    expect(free).toMatchObject({
      orderValue: { currency: "MYR", minValue: 299 },
      shippingRate: { currency: "MYR", value: 0 },
    });
  });

  test("has only the free band when the threshold is 0", () => {
    const { shippingConditions } = organizationJsonLd({ ...org, freeShippingThreshold: 0 })
      .hasShippingService;
    expect(shippingConditions).toHaveLength(1);
    expect(shippingConditions[0].shippingRate).toMatchObject({ value: 0 });
  });
});

describe("breadcrumbJsonLd", () => {
  test("numbers the items from 1 with absolute URLs", () => {
    const ld = breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Gym Tank Tops", path: "/shop/tank-tops" },
    ]);
    expect(ld.itemListElement).toEqual([
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Gym Tank Tops", item: `${SITE_URL}/shop/tank-tops` },
    ]);
  });
});

describe("faqJsonLd", () => {
  test("maps each FAQ row to a Question with an accepted Answer", () => {
    const ld = faqJsonLd([{ question: "How much is shipping?", answer: "Flat RM8 (West)." }]);
    expect(ld.mainEntity).toEqual([
      {
        "@type": "Question",
        name: "How much is shipping?",
        acceptedAnswer: { "@type": "Answer", text: "Flat RM8 (West)." },
      },
    ]);
  });
});

describe("blogPostingJsonLd", () => {
  test("includes dates only when they exist", () => {
    const dated = blogPostingJsonLd({
      headline: "CRAZYWORK × Forge Gym",
      path: "/collab/crazywork-x-forge-gym",
      datePublished: new Date("2026-01-02T00:00:00Z"),
      dateModified: new Date("2026-02-03T00:00:00Z"),
    });
    expect(dated.datePublished).toBe("2026-01-02T00:00:00.000Z");
    expect(dated.author).toMatchObject({ "@type": "Organization", name: "CRAZYWORK" });

    const undated = JSON.parse(
      jsonLdHtml(blogPostingJsonLd({ headline: "5 AM Club", path: "/mindset/5am-club" })),
    );
    expect(undated).not.toHaveProperty("datePublished");
    expect(undated).not.toHaveProperty("image");
  });
});

describe("collectionPageJsonLd", () => {
  test("lists each product in order with absolute urls", () => {
    const data = collectionPageJsonLd({
      name: "Gym Shorts",
      path: "/shop/shorts",
      description: "Shorts.",
      items: [
        { name: "Essential Shorts", path: "/product/essential-shorts", image: "/images/a.webp" },
        { name: "Mesh Shorts", path: "/product/mesh-shorts", image: null },
      ],
    });
    expect(data["@type"]).toBe("CollectionPage");
    expect(data.url).toBe(`${SITE_URL}/shop/shorts`);
    expect(data.mainEntity.numberOfItems).toBe(2);
    expect(data.mainEntity.itemListElement).toEqual([
      {
        "@type": "ListItem",
        position: 1,
        name: "Essential Shorts",
        url: `${SITE_URL}/product/essential-shorts`,
        image: `${SITE_URL}/images/a.webp`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Mesh Shorts",
        url: `${SITE_URL}/product/mesh-shorts`,
        image: undefined,
      },
    ]);
  });
});
