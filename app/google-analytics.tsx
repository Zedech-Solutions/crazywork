import Script from "next/script";

// CRAZYWORK GA4 property (crazywork.store). Measurement IDs are public by design.
const GA_MEASUREMENT_ID = "G-437FC517K5";

// Page views: the config call counts the first load, and GA4 enhanced
// measurement ("page changes based on browser history events") counts App
// Router navigations, which use history.pushState. No manual page_view here,
// or every client-side navigation would be counted twice.
export default function GoogleAnalytics() {
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}');
        `}
      </Script>
    </>
  );
}
