import { afterEach, describe, expect, it, vi } from "vitest";
import { leadEventId, trackPixelEvent } from "@/lib/pixel";

type Call = [string, string, Record<string, unknown>?, { eventID: string }?];

function installFbq(impl?: () => void) {
  const calls: Call[] = [];
  const fbq = vi.fn((...args: Call) => {
    calls.push(args);
    impl?.();
  });
  Object.defineProperty(window, "fbq", { writable: true, configurable: true, value: fbq });
  return { calls, fbq };
}

afterEach(() => {
  Reflect.deleteProperty(window, "fbq");
});

describe("Meta pixel events", () => {
  it("reports the event with its dedupe id and never re-initialises the pixel", () => {
    const { calls } = installFbq();
    trackPixelEvent("Lead", "lead_4b87eddd-fd83-42d5-9b23-e4f14babf579");
    trackPixelEvent("ViewContent");
    expect(calls[0]).toEqual([
      "track",
      "Lead",
      {},
      { eventID: "lead_4b87eddd-fd83-42d5-9b23-e4f14babf579" },
    ]);
    expect(calls[1]).toEqual(["track", "ViewContent", {}, undefined]);
    // A second `init` registers a second pixel object and doubles every later
    // PageView, so nothing outside __root.tsx may send one.
    expect(calls.some(([method]) => method !== "track")).toBe(false);
  });

  it("is a no-op when the pixel was blocked, and swallows one that throws", () => {
    expect(() => trackPixelEvent("Lead", "lead_x")).not.toThrow();
    const { fbq } = installFbq(() => {
      throw new Error("blocked");
    });
    expect(() => trackPixelEvent("Lead", "lead_x")).not.toThrow();
    expect(fbq).toHaveBeenCalledOnce();
  });

  it("keys the Lead on the click journey, so a repeated tap is one conversion", () => {
    const click = "4b87eddd-fd83-42d5-9b23-e4f14babf579";
    expect(leadEventId(click)).toBe(`lead_${click}`);
    expect(leadEventId(click)).toBe(leadEventId(click));
  });

  it("still reports an unattributed journey rather than dropping it", () => {
    const first = leadEventId(null);
    expect(first).toMatch(/^lead_[0-9a-f-]{36}$/i);
    expect(leadEventId(null)).not.toBe(first);
  });
});
