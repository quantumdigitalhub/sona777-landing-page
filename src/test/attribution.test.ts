import { afterEach, describe, expect, it } from "vitest";
import { vi } from "vitest";
import { readFbc, readFbp, reportClickToBackend } from "@/lib/attribution";
import { RESULTS_BASE_URL } from "@/lib/results";

function setCookies(value: string) {
  Object.defineProperty(document, "cookie", { writable: true, configurable: true, value });
}

afterEach(() => {
  setCookies("");
});

describe("Meta click identifiers", () => {
  it("reads both cookies verbatim, ignoring others around them", () => {
    setCookies(
      "sb-access=xyz; _fbp=fb.1.1796409565826.376435522171808655; other=1; _fbc=fb.1.1796409565826.IwAR0abc-def_123",
    );
    expect(readFbp()).toBe("fb.1.1796409565826.376435522171808655");
    expect(readFbc()).toBe("fb.1.1796409565826.IwAR0abc-def_123");
  });

  it("returns null when the pixel never ran, rather than guessing", () => {
    setCookies("");
    expect(readFbp()).toBeNull();
    expect(readFbc()).toBeNull();
  });

  // A visitor who arrived without an fbclid has _fbp and no _fbc. That is the
  // common case and must still produce an attributable browser id.
  it("reports fbp alone when there was no ad click", () => {
    setCookies("_fbp=fb.1.1796409565826.376435522171808655");
    expect(readFbp()).toBe("fb.1.1796409565826.376435522171808655");
    expect(readFbc()).toBeNull();
  });

  it("refuses a value that is not Meta's shape", () => {
    setCookies("_fbp=deleted; _fbc=null");
    expect(readFbp()).toBeNull();
    expect(readFbc()).toBeNull();
  });

  // Half an identifier matches nothing and is indistinguishable from a real
  // one, so an over-long cookie is dropped rather than truncated to the column.
  it("drops a value longer than its column instead of truncating it", () => {
    setCookies(`_fbp=fb.1.1796409565826.${"9".repeat(200)}`);
    expect(readFbp()).toBeNull();
  });

  it("does not parse fbclid out of the URL when the pixel is blocked", () => {
    setCookies("");
    window.history.replaceState({}, "", "/?fbclid=IwAR0abc");
    expect(readFbc()).toBeNull();
    window.history.replaceState({}, "", "/");
  });

  describe("reporting them to the app backend", () => {
    const EVENT_ID = "lead_4b87eddd-fd83-42d5-9b23-e4f14babf579";

    function captureBeacon() {
      const sendBeacon = vi.fn((_url: string, _body?: BodyInit | null) => true);
      Object.defineProperty(navigator, "sendBeacon", {
        writable: true,
        configurable: true,
        value: sendBeacon,
      });
      return sendBeacon;
    }

    // jsdom's Blob has no text(); FileReader is the reader it does provide.
    async function bodyOf(sendBeacon: ReturnType<typeof captureBeacon>) {
      const blob = sendBeacon.mock.calls[0]?.[1] as unknown as Blob;
      const text = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(reader.error);
        reader.readAsText(blob);
      });
      return JSON.parse(text);
    }

    it("sends both cookies under the browser's own event id", async () => {
      setCookies("_fbp=fb.1.1796409565826.376435522171808655; _fbc=fb.1.1796412203291.IwAR0abc");
      const sendBeacon = captureBeacon();

      reportClickToBackend(EVENT_ID);

      // Same id as the pixel's Lead, so Meta keeps one of the pair rather than
      // counting the conversion twice.
      expect(await bodyOf(sendBeacon)).toEqual({
        event_id: EVENT_ID,
        fbp: "fb.1.1796409565826.376435522171808655",
        fbc: "fb.1.1796412203291.IwAR0abc",
      });
      expect(sendBeacon.mock.calls[0]?.[0]).toBe(
        new URL("public/meta/click", RESULTS_BASE_URL).href,
      );
    });

    it("sends text/plain, so the beacon needs no preflight the page cannot wait for", async () => {
      setCookies("_fbp=fb.1.1796409565826.376435522171808655");
      const sendBeacon = captureBeacon();

      reportClickToBackend(EVENT_ID);

      expect((sendBeacon.mock.calls[0]?.[1] as unknown as Blob).type).toBe("text/plain");
    });

    it("stays silent when there is nothing to add", () => {
      setCookies("");
      const sendBeacon = captureBeacon();

      reportClickToBackend(EVENT_ID);

      expect(sendBeacon).not.toHaveBeenCalled();
    });

    it("never throws when the browser has no sendBeacon", () => {
      setCookies("_fbp=fb.1.1796409565826.376435522171808655");
      Object.defineProperty(navigator, "sendBeacon", {
        writable: true,
        configurable: true,
        value: undefined,
      });

      expect(() => reportClickToBackend(EVENT_ID)).not.toThrow();
    });
  });
});
