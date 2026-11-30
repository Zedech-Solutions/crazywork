import type { Metadata } from "next";
import { breadcrumbJsonLd, JsonLd } from "@/lib/jsonld";
import { formatRM } from "@/lib/money";
import { pageMeta } from "@/lib/seo";
import { getSettings } from "@/lib/settings";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Shipping & Returns",
  description:
    "How CRAZYWORK ships across West and East Malaysia, when shipping is free, and how to get a free size exchange within 3 days for unworn items.",
  ...pageMeta("/shipping-returns"),
};

const linkClass = "text-ember underline hover:text-ink";

// Fees and the free-shipping threshold come from settings, the same values checkout uses.
export default async function ShippingReturnsPage() {
  const s = await getSettings();
  const instagram = s.socialInstagram ? (
    <a href={s.socialInstagram} target="_blank" rel="noopener noreferrer" className={linkClass}>
      Instagram{s.socialInstagramHandle ? ` (${s.socialInstagramHandle})` : ""}
    </a>
  ) : (
    "Instagram"
  );

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Shipping & Returns", path: "/shipping-returns" },
        ])}
      />
      <p className="eyebrow text-ember">Help</p>
      <h1 className="headline mt-1 text-6xl">Shipping &amp; Returns</h1>

      <section className="mt-12">
        <h2 className="subhead border-b border-ink pb-2 text-2xl">Shipping</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-brown">
          <li>West Malaysia: {formatRM(s.shippingWest)}.</li>
          <li>East Malaysia: {formatRM(s.shippingEast)}.</li>
          <li>Free shipping on orders of {formatRM(s.freeShippingThreshold)} or more.</li>
          <li>
            We ship to Singapore too — DM us on {instagram} and we will sort the rest
            out!
          </li>
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="subhead border-b border-ink pb-2 text-2xl">Exchanges &amp; returns</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-brown">
          <li>You can exchange for a different size within 3 days of receiving your order.</li>
          <li>The item must not have been worn.</li>
          <li>We pay the postage for exchanges.</li>
          <li>We do not offer refunds.</li>
        </ul>
        <p className="mt-6 text-sm leading-relaxed text-brown">
          To request an exchange, DM us on {instagram}
          {s.socialEmail && (
            <>
              {" "}or email{" "}
              <a href={`mailto:${s.socialEmail}`} className={linkClass}>
                {s.socialEmail}
              </a>
            </>
          )}
          .
        </p>
      </section>
    </div>
  );
}
