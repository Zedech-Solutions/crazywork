import type { Metadata } from "next";
import type { ReactNode } from "react";
import { breadcrumbJsonLd, JsonLd } from "@/lib/jsonld";
import { pageMeta } from "@/lib/seo";
import { getSettings } from "@/lib/settings";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Privacy Notice",
  description:
    "What personal data CRAZYWORK collects when you shop or sign in, why, who receives it, how long it is kept, and how to ask to see or correct it.",
  ...pageMeta("/privacy"),
};

const linkClass = "text-ember underline hover:text-ink";
const listClass = "mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-brown";

type Section = { heading: string; items?: string[]; after?: string };
type Notice = {
  lang: "en" | "ms";
  id: string;
  title: string;
  intro: string;
  sections: Section[];
  contactHeading: string;
  contactBefore: string;
};

// Every line mirrors what the code does today (checkout, auth, emails, alerts,
// trackers, hosting); update BOTH languages when any of those change.
// PDPA asks for the notice in Bahasa Malaysia and English.
const NOTICES: Notice[] = [
  {
    lang: "en",
    id: "english",
    title: "Privacy Notice",
    intro:
      "This notice explains what personal data CRAZYWORK collects, why we use it, who we share it with, and how you can see or correct it. It is given under Malaysia's Personal Data Protection Act 2010 (PDPA).",
    sections: [
      {
        heading: "What we collect",
        items: [
          "When you order: your name, email, delivery address, postcode, city, state, and your phone number if you give it. We also keep your order note, the items you bought, the amounts paid, any discount code used, the payment reference from Stripe, and the courier and tracking number.",
          "When you create an account: your name, email and password. Your password is stored hashed, never as plain text.",
          "When you sign in with Google: your name, email and profile picture from Google.",
          "When you are signed in: your wishlist, and the IP address and browser type of each sign-in session.",
          "When you ask for a discount code or to be told when a drop goes live: your email.",
          "When you use sign-in, checkout, order lookup or our email forms: your IP address, to stop too many requests.",
          "Through Google Analytics and the Meta Pixel: the pages you visit and what you buy. The Meta Pixel also records products you add to your cart and when you start checkout.",
        ],
        after:
          "You must give your name, email and delivery address to place an order. Your phone number is optional.",
      },
      {
        heading: "Why we use it",
        items: [
          "To take payment for your order and deliver it.",
          "To email you about your order: confirmation, status changes and tracking.",
          "To run your account, keep you signed in and reset your password.",
          "To send your welcome discount code, and to email you when a drop you signed up for goes live.",
          "To protect the store from abuse, such as too many requests.",
          "To understand how people use the site and to measure our ads.",
        ],
      },
      {
        heading: "Who we share it with",
        items: [
          "Stripe takes payment. It receives your email, the order number and the total. You enter your card or other payment details on Stripe's own checkout page. We never see or store your full card details.",
          "Resend sends our emails. It receives your email address and what each email says, such as your order number, items, total, order status, courier, tracking number, discount code or password reset link.",
          "Discord: our private team channel gets an alert for each paid order with the order number, your name, the total and the items.",
          "Google (sign-in): if you sign in with Google, Google shares your name, email and profile picture with us.",
          "Google Analytics receives the pages you visit and, after a paid order, the order number, total and items (product ID, price and quantity).",
          "Meta (Meta Pixel) receives the pages you visit, products you add to your cart, when you start checkout, and what you buy (product IDs, quantities, prices and total).",
          "Instagram: our Community page shows Instagram posts. They load from Instagram, so Instagram can see your visit.",
          "Vercel hosts this website, so your visits pass through Vercel's servers.",
          "Neon hosts our database, which holds orders, accounts and email signups.",
          "Cloudflare R2 stores and serves our product and site photos and videos. It does not hold your order or account details.",
        ],
      },
      {
        heading: "Cookies and browser storage",
        items: [
          "A sign-in cookie keeps you logged in.",
          "Your cart and the checkout form you are filling in are saved in your browser, so they are still there when you come back. Saved checkout details are cleared after 7 days.",
          "Google Analytics and the Meta Pixel set their own cookies to recognise your browser across visits.",
          "You can clear or block cookies and site data in your browser settings.",
        ],
      },
      {
        heading: "How long we keep it",
        items: [
          "We keep your personal data only as long as needed for the purposes above.",
          "Drop launch signups are deleted once the launch email has been sent.",
        ],
      },
    ],
    contactHeading: "See or correct your data",
    contactBefore:
      "To ask for a copy of your personal data, to correct it, or with any question about this notice, contact us at",
  },
  {
    lang: "ms",
    id: "bahasa-malaysia",
    title: "Notis Privasi",
    intro:
      "Notis ini menerangkan data peribadi yang dikumpul oleh CRAZYWORK, sebab kami menggunakannya, pihak yang menerimanya daripada kami, dan cara anda boleh melihat atau membetulkannya. Notis ini diberikan di bawah Akta Perlindungan Data Peribadi 2010 (PDPA) Malaysia.",
    sections: [
      {
        heading: "Data yang kami kumpul",
        items: [
          "Apabila anda membuat pesanan: nama, e-mel, alamat penghantaran, poskod, bandar, negeri, dan nombor telefon anda jika diberikan. Kami juga menyimpan nota pesanan anda, item yang dibeli, jumlah yang dibayar, sebarang kod diskaun yang digunakan, rujukan pembayaran daripada Stripe, serta kurier dan nombor penjejakan.",
          "Apabila anda membuat akaun: nama, e-mel dan kata laluan anda. Kata laluan anda disimpan dalam bentuk cincangan (hashed), bukan sebagai teks biasa.",
          "Apabila anda log masuk dengan Google: nama, e-mel dan gambar profil anda daripada Google.",
          "Semasa anda log masuk: senarai hajat (wishlist) anda, serta alamat IP dan jenis pelayar bagi setiap sesi log masuk.",
          "Apabila anda meminta kod diskaun atau ingin dimaklumkan apabila drop baharu dilancarkan: e-mel anda.",
          "Apabila anda menggunakan borang log masuk, pembayaran, semakan pesanan atau borang e-mel kami: alamat IP anda, untuk menghalang permintaan yang berlebihan.",
          "Melalui Google Analytics dan Meta Pixel: halaman yang anda lawati dan barang yang anda beli. Meta Pixel juga merekodkan produk yang anda masukkan ke dalam troli dan bila anda mula membuat pembayaran.",
        ],
        after:
          "Anda perlu memberikan nama, e-mel dan alamat penghantaran untuk membuat pesanan. Nombor telefon adalah pilihan.",
      },
      {
        heading: "Sebab kami menggunakannya",
        items: [
          "Untuk menerima bayaran bagi pesanan anda dan menghantarnya.",
          "Untuk menghantar e-mel tentang pesanan anda: pengesahan, perubahan status dan penjejakan.",
          "Untuk mengurus akaun anda, memastikan anda kekal log masuk dan menetapkan semula kata laluan anda.",
          "Untuk menghantar kod diskaun alu-aluan anda, dan memaklumkan anda melalui e-mel apabila drop yang anda daftar dilancarkan.",
          "Untuk melindungi kedai daripada penyalahgunaan, seperti permintaan yang berlebihan.",
          "Untuk memahami cara orang menggunakan laman web ini dan mengukur keberkesanan iklan kami.",
        ],
      },
      {
        heading: "Pihak yang menerima data anda",
        items: [
          "Stripe memproses pembayaran. Stripe menerima e-mel anda, nombor pesanan dan jumlah bayaran. Anda memasukkan butiran kad atau kaedah pembayaran lain di halaman pembayaran Stripe sendiri. Kami tidak pernah melihat atau menyimpan butiran penuh kad anda.",
          "Resend menghantar e-mel kami. Resend menerima alamat e-mel anda dan kandungan setiap e-mel, seperti nombor pesanan, item, jumlah, status pesanan, kurier, nombor penjejakan, kod diskaun atau pautan tetapan semula kata laluan.",
          "Discord: saluran pasukan peribadi kami menerima makluman bagi setiap pesanan yang telah dibayar, termasuk nombor pesanan, nama anda, jumlah dan item.",
          "Google (log masuk): jika anda log masuk dengan Google, Google berkongsi nama, e-mel dan gambar profil anda dengan kami.",
          "Google Analytics menerima halaman yang anda lawati dan, selepas pesanan dibayar, nombor pesanan, jumlah dan item (ID produk, harga dan kuantiti).",
          "Meta (Meta Pixel) menerima halaman yang anda lawati, produk yang anda masukkan ke dalam troli, bila anda mula membuat pembayaran, dan barang yang anda beli (ID produk, kuantiti, harga dan jumlah).",
          "Instagram: halaman Komuniti kami memaparkan hantaran Instagram. Hantaran ini dimuatkan daripada Instagram, jadi Instagram boleh melihat lawatan anda.",
          "Vercel mengehos laman web ini, jadi lawatan anda melalui pelayan Vercel.",
          "Neon mengehos pangkalan data kami, yang menyimpan pesanan, akaun dan pendaftaran e-mel.",
          "Cloudflare R2 menyimpan dan memaparkan foto serta video produk dan laman web kami. Ia tidak menyimpan butiran pesanan atau akaun anda.",
        ],
      },
      {
        heading: "Kuki dan storan pelayar",
        items: [
          "Kuki log masuk memastikan anda kekal log masuk.",
          "Troli anda dan borang pembayaran yang sedang anda isi disimpan dalam pelayar anda, supaya masih ada apabila anda kembali. Butiran pembayaran yang disimpan akan dipadam selepas 7 hari.",
          "Google Analytics dan Meta Pixel menetapkan kuki mereka sendiri untuk mengenali pelayar anda pada setiap lawatan.",
          "Anda boleh memadam atau menyekat kuki dan data laman web dalam tetapan pelayar anda.",
        ],
      },
      {
        heading: "Tempoh penyimpanan",
        items: [
          "Kami menyimpan data peribadi anda hanya selama yang diperlukan untuk tujuan di atas.",
          "Pendaftaran untuk pelancaran drop dipadam sebaik sahaja e-mel pelancaran dihantar.",
        ],
      },
    ],
    contactHeading: "Melihat atau membetulkan data anda",
    contactBefore:
      "Untuk meminta salinan data peribadi anda, membetulkannya, atau jika ada sebarang pertanyaan tentang notis ini, hubungi kami di",
  },
];

export default async function PrivacyPage() {
  const s = await getSettings();
  const contact: ReactNode = s.socialEmail ? (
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
      <p className="mt-4 text-sm text-brown">
        <a href="#english" className={linkClass}>English</a>
        {" · "}
        <a href="#bahasa-malaysia" className={linkClass} lang="ms">Bahasa Malaysia</a>
      </p>

      {NOTICES.map((n) => (
        <article key={n.id} id={n.id} lang={n.lang} className="mt-12 scroll-mt-24">
          {n.lang !== "en" && (
            <h2 className="headline border-t border-ink pt-10 text-5xl">{n.title}</h2>
          )}
          <p className="mt-6 text-sm leading-relaxed text-brown">{n.intro}</p>
          {n.sections.map((sec) => (
            <section key={sec.heading} className="mt-12">
              <h3 className="subhead border-b border-ink pb-2 text-2xl">{sec.heading}</h3>
              {sec.items && (
                <ul className={listClass}>
                  {sec.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {sec.after && <p className="mt-6 text-sm leading-relaxed text-brown">{sec.after}</p>}
            </section>
          ))}
          <section className="mt-12">
            <h3 className="subhead border-b border-ink pb-2 text-2xl">{n.contactHeading}</h3>
            <p className="mt-4 text-sm leading-relaxed text-brown">
              {n.contactBefore} {contact}.
            </p>
          </section>
        </article>
      ))}
    </div>
  );
}
