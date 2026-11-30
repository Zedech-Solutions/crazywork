import type { Metadata } from "next";
import { breadcrumbJsonLd, JsonLd } from "@/lib/jsonld";
import { pageMeta } from "@/lib/seo";
import { getSettings } from "@/lib/settings";

export const revalidate = 60;

// Draft wording pending owner approval: noindex, and left out of the sitemap
// and footer until it is approved.
export const metadata: Metadata = {
  title: "Privacy Notice",
  description:
    "What personal data CRAZYWORK collects when you shop or sign in, why, who receives it, how long it is kept, and how to ask to see or correct it.",
  ...pageMeta("/privacy"),
  robots: { index: false },
};

const linkClass = "text-ember underline hover:text-ink";
const listClass = "mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-brown";

// Every line mirrors what the code does today (checkout, auth, emails, alerts,
// trackers); update it when any of those change.
export default async function PrivacyPage() {
  const s = await getSettings();
  const contact = s.socialEmail ? (
    <a href={`mailto:${s.socialEmail}`} className={linkClass}>
      {s.socialEmail}
    </a>
  ) : (
    <a href={s.socialInstagram} target="_blank" rel="noopener noreferrer" className={linkClass}>
      Instagram
    </a>
  );

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy Notice", path: "/privacy" },
        ])}
      />
      <p className="eyebrow text-ember">Help</p>
      <h1 className="headline mt-1 text-6xl">Privacy Notice</h1>
      <p className="mt-6 text-sm leading-relaxed text-brown">
        This notice explains what personal data CRAZYWORK collects, why we use it, who we
        share it with, and how you can see or correct it. It is given under Malaysia&apos;s
        Personal Data Protection Act 2010 (PDPA).
      </p>

      <section className="mt-12">
        <h2 className="subhead border-b border-ink pb-2 text-2xl">What we collect</h2>
        <ul className={listClass}>
          <li>
            When you order: your name, email, delivery address, postcode, city, state, and
            your phone number if you give it. We also keep your order note, the items you
            bought, the amounts paid, any discount code used, the payment reference from
            Stripe, and the courier and tracking number.
          </li>
          <li>
            When you create an account: your name, email and password. Your password is
            stored hashed, never as plain text.
          </li>
          <li>When you sign in with Google: your name, email and profile picture from Google.</li>
          <li>
            When you are signed in: your wishlist, and the IP address and browser type of
            each sign-in session.
          </li>
          <li>
            When you ask for a discount code or to be told when a drop goes live: your email.
          </li>
          <li>
            When you use sign-in, checkout, order lookup or our email forms: your IP address,
            to stop too many requests.
          </li>
          <li>
            Through Google Analytics and the Meta Pixel: the pages you visit and what you buy.
            The Meta Pixel also records products you add to your cart and when you start
            checkout.
          </li>
        </ul>
        <p className="mt-6 text-sm leading-relaxed text-brown">
          You must give your name, email and delivery address to place an order. Your phone
          number is optional.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="subhead border-b border-ink pb-2 text-2xl">Why we use it</h2>
        <ul className={listClass}>
          <li>To take payment for your order and deliver it.</li>
          <li>To email you about your order: confirmation, status changes and tracking.</li>
          <li>To run your account, keep you signed in and reset your password.</li>
          <li>
            To send your welcome discount code, and to email you when a drop you signed up for
            goes live.
          </li>
          <li>To protect the store from abuse, such as too many requests.</li>
          <li>To understand how people use the site and to measure our ads.</li>
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="subhead border-b border-ink pb-2 text-2xl">Who we share it with</h2>
        <ul className={listClass}>
          <li>
            Stripe takes payment. It receives your email, the order number and the total. You
            enter your card or other payment details on Stripe&apos;s own checkout page. We
            never see or store your full card details.
          </li>
          <li>
            Resend sends our emails. It receives your email address and what each email says,
            such as your order number, items, total, order status, courier, tracking number,
            discount code or password reset link.
          </li>
          <li>
            Discord: our private team channel gets an alert for each paid order with the order
            number, your name, the total and the items.
          </li>
          <li>
            Google (sign-in): if you sign in with Google, Google shares your name, email and
            profile picture with us.
          </li>
          <li>
            Google Analytics receives the pages you visit and, after a paid order, the order
            number, total and items (product ID, price and quantity).
          </li>
          <li>
            Meta (Meta Pixel) receives the pages you visit, products you add to your cart, when
            you start checkout, and what you buy (product IDs, quantities, prices and total).
          </li>
          <li>
            Instagram: our Community page shows Instagram posts. They load from Instagram, so
            Instagram can see your visit.
          </li>
          <li>Vercel hosts this website, so your visits pass through Vercel&apos;s servers.</li>
          <li>
            Cloudflare R2 stores and serves our product and site photos and videos. It does not
            hold your order or account details.
          </li>
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="subhead border-b border-ink pb-2 text-2xl">Cookies and browser storage</h2>
        <ul className={listClass}>
          <li>A sign-in cookie keeps you logged in.</li>
          <li>
            Your cart and the checkout form you are filling in are saved in your browser, so
            they are still there when you come back. Saved checkout details are cleared after
            7 days.
          </li>
          <li>
            Google Analytics and the Meta Pixel set their own cookies to recognise your browser
            across visits.
          </li>
          <li>You can clear or block cookies and site data in your browser settings.</li>
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="subhead border-b border-ink pb-2 text-2xl">How long we keep it</h2>
        <ul className={listClass}>
          <li>We keep your personal data only as long as needed for the purposes above.</li>
          <li>Drop launch signups are deleted once the launch email has been sent.</li>
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="subhead border-b border-ink pb-2 text-2xl">See or correct your data</h2>
        <p className="mt-4 text-sm leading-relaxed text-brown">
          To ask for a copy of your personal data, to correct it, or with any question about
          this notice, contact us at {contact}.
        </p>
      </section>
    </div>
  );
}
