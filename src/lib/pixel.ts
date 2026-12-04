// Meta pixel events for the download funnel.
//
// The pixel is initialised once, in `__root.tsx`, and fires PageView on every
// route. Nothing here may call `fbq('init')`: the loader's own `if (f.fbq)
// return` stops the script loading twice but not a second `init`, which
// registers a second pixel object and reports every later PageView twice.
//
// Reporting is optional and the download is not. The pixel is a third-party
// script that an ad blocker, a failed CDN fetch or a privacy setting removes
// entirely, so an absent `fbq` is a silent no-op rather than a thrown error —
// the same rule the Supabase writes in `track.ts` follow.

type Fbq = (
  method: "track",
  event: string,
  data?: Record<string, unknown>,
  options?: { eventID: string },
) => void;

function resolveFbq(): Fbq | null {
  if (typeof window === "undefined") return null;
  const candidate = (window as unknown as { fbq?: unknown }).fbq;
  return typeof candidate === "function" ? (candidate as Fbq) : null;
}

export function trackPixelEvent(event: string, eventId?: string): void {
  const track = resolveFbq();
  if (!track) return;
  try {
    track("track", event, {}, eventId ? { eventID: eventId } : undefined);
  } catch {
    /* A measurement failure must never reach the visitor. */
  }
}

// Keyed on the click journey rather than on the tap. `download_clicks` already
// counts journeys — the private report is built on them — and Meta discards a
// repeated event_id, so a visitor who taps Download twice on one visit is one
// Lead on both sides instead of two on one. A journey with no recorded click
// still reports, unattributed, rather than being dropped.
export function leadEventId(clickId: string | null): string {
  return `lead_${clickId ?? crypto.randomUUID()}`;
}
