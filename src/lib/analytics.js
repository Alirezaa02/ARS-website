const PROD_HOSTNAME = "www.arswebservices.com";

// Loads and initialises GA4 only on the real production domain. Without this,
// every local `vite dev`/`vite preview` session (and the prerender build step,
// which headlessly visits every route) fires real page_view events into the
// live analytics property from localhost — polluting the only traffic data
// this business has.
export function initAnalytics() {
  if (typeof window === "undefined") return;
  if (window.location.hostname !== PROD_HOSTNAME) return;
  if (document.getElementById("ga4-script")) return;

  const script = document.createElement("script");
  script.id = "ga4-script";
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=G-SWYB5ZEG0L";
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", "G-SWYB5ZEG0L", { send_page_view: false });
}
