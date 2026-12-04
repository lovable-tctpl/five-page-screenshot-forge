import { site } from "./site";

declare global {
  interface Window {
    dataLayer?: unknown[];
    __ideafluenceAnalyticsStarted?: boolean;
  }
}

// Editing previews and local runs are not real visits, so they are never counted.
export function shouldTrackHost(hostname: string) {
  const host = hostname.toLowerCase();
  if (host === "" || host === "localhost" || host === "127.0.0.1" || host === "[::1]") return false;
  if (host.includes("id-preview--") || host.endsWith(".lovableproject.com")) return false;
  return true;
}

// Call from an effect only: it reads browser globals and adds the Google tag once per page load.
// Google Analytics sends the first page view itself and one for each in-site navigation.
export function startAnalytics() {
  if (typeof window === "undefined") return;
  const measurementId = site.analyticsMeasurementId;
  if (!measurementId || window.__ideafluenceAnalyticsStarted) return;
  if (!shouldTrackHost(window.location.hostname)) return;
  window.__ideafluenceAnalyticsStarted = true;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);

  const dataLayer = (window.dataLayer = window.dataLayer ?? []);
  function gtag(..._args: unknown[]) {
    // eslint-disable-next-line prefer-rest-params -- gtag.js needs the Arguments object
    dataLayer.push(arguments);
  }
  gtag("set", "developer_id.dZjgwMW", true);
  gtag("js", new Date());
  gtag("config", measurementId);
}
