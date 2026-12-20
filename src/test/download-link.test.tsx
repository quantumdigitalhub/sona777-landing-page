import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { DownloadLink } from "@/components/DownloadLink";
import { Button } from "@/components/ui/button";
import { trackApkDownload, trackDownload } from "@/lib/track";

const settings = vi.hoisted(() => ({ url: "https://example.com/madhur777.apk" }));
vi.mock("@/lib/data", () => ({
  get APK_URL() {
    return settings.url;
  },
}));
vi.mock("@/lib/track", () => ({
  trackDownload: vi.fn(),
  trackApkDownload: vi.fn().mockResolvedValue(undefined),
}));

afterEach(() => {
  cleanup();
  settings.url = "https://example.com/madhur777.apk";
  vi.clearAllMocks();
});

describe("Direct app download", () => {
  it("downloads the APK from a styled button without navigating to the installation page", () => {
    render(
      <Button asChild>
        <DownloadLink placement="hero">Download App</DownloadLink>
      </Button>,
    );
    const link = screen.getByRole("link", { name: "Download App" });
    expect(link).toHaveAttribute("href", settings.url);
    expect(link).toHaveAttribute("download");
    let nativeDownloadAllowed = false;
    link.addEventListener("click", (event) => {
      nativeDownloadAllowed = !event.defaultPrevented;
      event.preventDefault();
    });
    fireEvent.click(link);
    expect(nativeDownloadAllowed).toBe(true);
    expect(trackDownload).toHaveBeenCalledWith("hero");
    expect(trackApkDownload).toHaveBeenCalledOnce();
    expect(vi.mocked(trackDownload).mock.invocationCallOrder[0]).toBeLessThan(
      vi.mocked(trackApkDownload).mock.invocationCallOrder[0]!,
    );
  });

  it.each(["", "invalid", "https://", "http://example.com/app.apk"])(
    "shows an unavailable state for invalid app URL %s",
    (url) => {
      settings.url = url;
      render(<DownloadLink placement="hero">Download App</DownloadLink>);
      const unavailable = screen.getByRole("link", { name: "Download unavailable" });
      expect(unavailable).toHaveAttribute("aria-disabled", "true");
      expect(unavailable).not.toHaveAttribute("href");
      fireEvent.click(unavailable);
      expect(trackDownload).not.toHaveBeenCalled();
      expect(trackApkDownload).not.toHaveBeenCalled();
    },
  );
});
