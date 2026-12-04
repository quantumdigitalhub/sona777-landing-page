// Meta's click identifiers, read from the cookies the pixel writes.
//
// `_fbp` is a browser id the pixel sets on first visit; `_fbc` is the click id
// it derives from an `fbclid` in the landing URL. Together they are the join
// key the Conversions API events are missing — CompleteRegistration and
// Purchase happen inside the Android app, which has no cookie of ours, so
// without these a conversion is matched only on a hashed phone number.
//
// Read, never derived. The `fbclid` could be parsed out of the URL ourselves
// when the pixel is blocked, and deliberately is not: that would rebuild an
// identifier the visitor's own blocker removed, and a visitor whose pixel
// never ran has no `_fbp` to pair it with anyway.
//
// Shape-checked before being returned. Both cookies are `fb.<n>.<ms>.<rest>`;
// anything else is somebody else's cookie of the same name, or a truncated
// one, and a wrong `fbc` attributes a conversion to an ad that did not earn it.

import { RESULTS_BASE_URL } from "@/lib/results";

const SHAPE = /^fb\.\d+\.\d+\..+$/;

function cookieValue(name: string): string | null {
  if (typeof document === "undefined") return null;
  try {
    const match = document.cookie.match(new RegExp(`(?:^|;\\s*)${name}=([^;]*)`));
    const raw = match?.[1];
    return raw === undefined ? null : decodeURIComponent(raw);
  } catch {
    return null;
  }
}

function identifier(name: string, maxLength: number): string | null {
  const value = cookieValue(name);
  if (!value || !SHAPE.test(value) || value.length > maxLength) return null;
  return value;
}

// Column limits in 0002_meta_click_identifiers.sql. Over-long means a cookie
// this code does not understand, so it is dropped rather than truncated: half
// an identifier matches nothing and is indistinguishable from a real one.
export function readFbp(): string | null {
  return identifier("_fbp", 100);
}

export function readFbc(): string | null {
  return identifier("_fbc", 500);
}

/**
 * Hand the cookies to the app backend, so the server-side conversion can carry
 * them.
 *
 * The same `eventId` the browser gave `fbq('track', 'Lead', …)`: Meta keeps one
 * of the pair, so this is a second report of one conversion rather than two.
 * Worth sending even when the pixel worked — and especially when it did not,
 * because a beacon to the operator's own domain still arrives when
 * `fbevents.js` was blocked.
 *
 * `sendBeacon`, not `fetch`, for two reasons. The caller navigates to the APK
 * immediately afterwards, and a beacon is the only request guaranteed to
 * outlive the document that started it. And it sends `text/plain`, which keeps
 * this a simple cross-origin request with no preflight for a page that is about
 * to be torn down to wait for.
 *
 * Resolved against RESULTS_BASE_URL so a backend domain change is one edit, the
 * rule the result feeds already follow.
 */
export function reportClickToBackend(eventId: string): void {
  const fbp = readFbp();
  const fbc = readFbc();

  // Nothing the pixel could not already report on its own, and nothing to
  // match it to. Sending it would leave an unattributable Lead on record.
  if (fbp === null && fbc === null) return;
  if (typeof navigator === "undefined" || typeof navigator.sendBeacon !== "function") return;

  try {
    const body = new Blob([JSON.stringify({ event_id: eventId, fbp, fbc })], {
      type: "text/plain",
    });
    navigator.sendBeacon(new URL("public/meta/click", RESULTS_BASE_URL).href, body);
  } catch {
    /* Measurement is optional; the download it measures is not. */
  }
}
