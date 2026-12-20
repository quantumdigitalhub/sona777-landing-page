import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Download, Menu, X } from "lucide-react";
import { Brand } from "@/components/Brand";
import { Button } from "@/components/ui/button";
import { DownloadLink } from "@/components/DownloadLink";
import { useLanguage } from "@/lib/language";
import type { Placement } from "@/lib/track";

export function DownloadBtn({
  big = false,
  placement = "header",
}: {
  big?: boolean;
  placement?: Placement;
}) {
  const { t } = useLanguage();
  return (
    <Button asChild className={big ? "download-button download-button-hero" : "download-button"}>
      <DownloadLink placement={placement}>
        <Download aria-hidden="true" />
        {t("Download App", "ऐप डाउनलोड करें")}
        <ArrowRight aria-hidden="true" />
      </DownloadLink>
    </Button>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const navigation = (
    <>
      <Link to="/" onClick={() => setOpen(false)}>
        {t("Home", "होम")}
      </Link>
      <Link to="/" hash="about" onClick={() => setOpen(false)}>
        {t("About Us", "हमारे बारे में")}
      </Link>
      <Link to="/charts" onClick={() => setOpen(false)}>
        {t("Charts", "चार्ट")}
      </Link>
      <Link to="/" hash="how" onClick={() => setOpen(false)}>
        {t("How to Install", "इंस्टॉल कैसे करें")}
      </Link>
      <Link to="/" hash="faq" onClick={() => setOpen(false)}>
        {t("FAQs", "सवाल-जवाब")}
      </Link>
    </>
  );
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" aria-label="Madhur 777 home">
          <Brand />
        </Link>
        <nav aria-label={t("Main navigation", "मुख्य नेविगेशन")} className="desktop-navigation">
          {navigation}
        </nav>
        <div className="header-actions">
          <button
            type="button"
            className="language-toggle"
            onClick={() => setLanguage(language === "en" ? "hi" : "en")}
            aria-label={language === "en" ? "Switch to Hindi" : "Switch to English"}
          >
            {language === "en" ? "हिन्दी" : "English"}
          </button>
          <div className="header-download">
            <DownloadBtn />
          </div>
          <button
            type="button"
            className="menu-toggle"
            onClick={() => setOpen(!open)}
            aria-label={t(open ? "Close menu" : "Open menu", open ? "मेन्यू बंद करें" : "मेन्यू खोलें")}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav
          id="mobile-navigation"
          aria-label={t("Mobile navigation", "मोबाइल नेविगेशन")}
          className="mobile-navigation"
        >
          {navigation}
          <DownloadBtn />
        </nav>
      )}
      <svg
        className="header-wave"
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 40C240-18 365-14 610 28S1120 105 1440 99V0H0Z" fill="currentColor" />
      </svg>
    </header>
  );
}

export function SiteFooter() {
  const { t } = useLanguage();
  return (
    <>
      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            <Link to="/" aria-label="Madhur 777 home">
              <Brand vertical />
            </Link>
            <p>
              {t(
                "Live results. Market charts. One destination.",
                "लाइव परिणाम। मार्केट चार्ट। एक ही जगह।",
              )}
            </p>
          </div>
          <div className="footer-age">
            <span>18+</span>
            <p>
              {t(
                "For adults only. Play responsibly. Only participate where permitted by local law.",
                "केवल वयस्कों के लिए। ज़िम्मेदारी से खेलें। केवल वहाँ भाग लें जहाँ स्थानीय कानून अनुमति देता है।",
              )}
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Madhur 777.</p>
          <Link to="/" hash="how">
            {t("Installation steps", "इंस्टॉलेशन के चरण")}
          </Link>
          <Link to="/blog">{t("Market guides", "मार्केट गाइड")}</Link>
        </div>
      </footer>
      <div className="h-20 md:hidden" />
      <div className="mobile-download">
        <DownloadBtn placement="sticky_mobile" />
      </div>
    </>
  );
}
