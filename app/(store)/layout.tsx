import { CartProvider } from "@/components/cart/cart-context";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { WishlistProvider } from "@/components/wishlist/wishlist-context";
import { EmailPopup } from "@/components/site/email-popup";
import { Footer } from "@/components/site/footer";
import { Navbar } from "@/components/site/navbar";
import { JsonLd, organizationJsonLd, websiteJsonLd } from "@/lib/jsonld";
import { getSettings } from "@/lib/settings";
import GoogleAnalytics from "@/app/google-analytics";

export default async function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSettings();
  return (
    <CartProvider>
      <WishlistProvider>
      <JsonLd data={[organizationJsonLd(settings), websiteJsonLd()]} />
      {/* Store pages only (not /admin), and production only so previews and dev never send data. */}
      {process.env.VERCEL_ENV === "production" && <GoogleAnalytics />}
      {settings.announcementBar && (
        <p className="bg-ember px-4 py-1.5 text-center text-xs font-bold uppercase tracking-[0.25em] text-peach">
          {settings.announcementBar}
        </p>
      )}
      <Navbar />
      <main className="min-h-[70vh]">{children}</main>
      <Footer />
      <CartDrawer />
      {settings.emailPopupEnabled && (
        <EmailPopup
          delaySeconds={settings.popupDelaySeconds}
          percentage={settings.emailPopupPercentage}
          eyebrow={settings.emailPopupEyebrow}
          headline={settings.emailPopupHeadline}
          body={settings.emailPopupBody}
        />
      )}
      </WishlistProvider>
    </CartProvider>
  );
}
