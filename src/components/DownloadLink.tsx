import type { ComponentPropsWithoutRef } from "react";
import { APK_URL } from "@/lib/data";
import { useLanguage } from "@/lib/language";
import { trackApkDownload, trackDownload, type Placement } from "@/lib/track";
import { cn } from "@/lib/utils";

type DownloadLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href" | "onClick" | "download"> & {
  placement: Placement;
};

export function DownloadLink({ placement, children, className, ...props }: DownloadLinkProps) {
  const { t } = useLanguage();
  let available = false;
  try {
    available = new URL(APK_URL).protocol === "https:";
  } catch {
    available = false;
  }

  if (!available) {
    return (
      <span
        {...props}
        role="link"
        aria-disabled="true"
        aria-label={t("Download unavailable", "डाउनलोड उपलब्ध नहीं है")}
        className={cn(className, "cursor-not-allowed opacity-50")}
      >
        {t("Download unavailable", "डाउनलोड उपलब्ध नहीं है")}
      </span>
    );
  }

  return (
    <a
      {...props}
      className={className}
      href={APK_URL}
      download
      data-download-placement={placement}
      onClick={() => {
        trackDownload(placement);
        void trackApkDownload().catch(() => undefined);
      }}
    >
      {children}
    </a>
  );
}
