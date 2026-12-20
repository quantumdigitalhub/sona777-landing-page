import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowUpRight,
  BarChart3,
  Download,
  Headphones,
  Radio,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import verticalLogo from "@/assets/madhur777-vertical.png";
import { SiteHeader, SiteFooter, DownloadBtn } from "@/components/SiteHeader";
import { LiveMarkets } from "@/components/LiveMarkets";
import { WhatsAppSupport } from "@/components/WhatsAppSupport";
import { APK_URL } from "@/lib/data";
import { useLanguage } from "@/lib/language";
import { resultsQueryOptions } from "@/lib/results-query";

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(resultsQueryOptions),
  errorComponent: () => (
    <p role="alert" className="p-8 text-center">
      Results could not load. Please refresh the page.
    </p>
  ),
  head: () => ({
    meta: [
      { title: "Madhur 777 – Live Matka Results, Charts & Android App" },
      {
        name: "description",
        content:
          "Explore Madhur 777 live market results and Jodi and Panel charts. Find Android app availability and installation information.",
      },
      { property: "og:title", content: "Madhur 777 – Live Results & Market Charts" },
      {
        property: "og:description",
        content:
          "Your markets, all in one place. Published results, Jodi and Panel charts, and Android app updates.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function HeroLogo({ mobile = false }: { mobile?: boolean }) {
  return (
    <div className={`hero-logo ${mobile ? "hero-logo-mobile" : "hero-logo-desktop"}`}>
      <img src={verticalLogo} alt="Madhur 777" width={1774} height={887} fetchPriority="high" />
    </div>
  );
}

function Index() {
  const { t } = useLanguage();
  const features = [
    { icon: Radio, title: t("LIVE", "लाइव"), subtitle: t("MARKET RESULTS", "मार्केट परिणाम") },
    {
      icon: BarChart3,
      title: t("JODI & PANEL", "जोड़ी और पैनल"),
      subtitle: t("MARKET CHARTS", "मार्केट चार्ट"),
    },
    { icon: Smartphone, title: "ANDROID", subtitle: t("APP UPDATES", "ऐप अपडेट") },
    { icon: ShieldCheck, title: "18+", subtitle: t("ADULTS ONLY", "केवल वयस्क") },
  ];
  const steps = [
    {
      icon: Download,
      title: t("Download the app", "ऐप डाउनलोड करें"),
      body: APK_URL
        ? t(
            "Tap Download App to get the Android APK directly.",
            "Android APK सीधे पाने के लिए ऐप डाउनलोड करें पर टैप करें।",
          )
        : t(
            "The Android APK is coming soon. Download buttons will become available when the file is ready.",
            "Android APK जल्द उपलब्ध होगी। फ़ाइल तैयार होने पर डाउनलोड बटन उपलब्ध होंगे।",
          ),
    },
    {
      icon: Smartphone,
      title: t("Install on Android", "Android पर इंस्टॉल करें"),
      body: t(
        "Once available, open the APK from Downloads and follow Android’s installation prompts. Keep Play Protect enabled.",
        "उपलब्ध होने पर Downloads से APK खोलें और Android के इंस्टॉलेशन निर्देशों का पालन करें। Play Protect चालू रखें।",
      ),
    },
    {
      icon: BarChart3,
      title: t("Explore your markets", "अपने मार्केट देखें"),
      body: t(
        "Browse published results and market charts here whenever you need an update.",
        "अपडेट के लिए यहाँ प्रकाशित परिणाम और मार्केट चार्ट देखें।",
      ),
    },
  ];
  const questions = [
    [
      t("How do I download Madhur 777?", "Madhur 777 डाउनलोड कैसे करें?"),
      APK_URL
        ? t(
            "Tap any Download App button to start downloading the APK directly. Open the file from Downloads to install it on Android.",
            "APK सीधे डाउनलोड करने के लिए ऐप डाउनलोड करें बटन पर टैप करें। Android पर इंस्टॉल करने के लिए Downloads से फ़ाइल खोलें।",
          )
        : t(
            "The APK download is not available yet. Once it is ready, every Download App button will link directly to the file. You can already view results and charts here.",
            "APK डाउनलोड अभी उपलब्ध नहीं है। तैयार होने पर हर ऐप डाउनलोड करें बटन सीधे फ़ाइल से जुड़ेगा। आप यहाँ परिणाम और चार्ट अभी देख सकते हैं।",
          ),
    ],
    [
      t("Where can I find results and charts?", "परिणाम और चार्ट कहाँ मिलेंगे?"),
      t(
        "Published results appear below. Use View Chart on a market card, or open Charts from the navigation.",
        "प्रकाशित परिणाम नीचे दिखते हैं। मार्केट कार्ड पर चार्ट देखें चुनें या नेविगेशन से चार्ट खोलें।",
      ),
    ],
    [
      t("Will the APK work on iPhone?", "क्या APK iPhone पर काम करेगी?"),
      t(
        "APK files are for Android phones and cannot be installed on iPhone.",
        "APK फ़ाइलें Android फ़ोन के लिए हैं और iPhone पर इंस्टॉल नहीं होतीं।",
      ),
    ],
    [
      t("Why is a result unavailable?", "परिणाम उपलब्ध क्यों नहीं है?"),
      t(
        "A result may not have been published, or the result service may be temporarily unavailable. Use Refresh or check again later.",
        "परिणाम अभी प्रकाशित नहीं हुआ हो सकता है या परिणाम सेवा अस्थायी रूप से अनुपलब्ध हो सकती है। रीफ़्रेश करें या बाद में दोबारा देखें।",
      ),
    ],
  ];
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        <section className="hero-section" aria-labelledby="hero-heading">
          <div className="hero-copy">
            <div className="hero-badge">
              <span aria-hidden="true">🇮🇳</span>
              {t("YOUR MARKETS. ONE DESTINATION.", "आपके मार्केट। एक ही जगह।")}
            </div>
            <p className="hero-welcome">
              {t("WELCOME TO", "आपका स्वागत है")}
              <span />
            </p>
            <h1 id="hero-heading" className="hero-brand">
              MADHUR <span>777</span>
            </h1>
            <h2 className="hero-headline">
              {t("Your next move starts here.", "हर अपडेट, आपके साथ।")}
            </h2>
            <p className="hero-subtitle">{t("Stay connected. Stay ahead.", "जुड़े रहें। अपडेट रहें।")}</p>
            <HeroLogo mobile />
            <div className="hero-download">
              <DownloadBtn big placement="hero" />
              <p role="status">
                {APK_URL
                  ? "Android APK"
                  : t("Android APK coming soon", "Android APK जल्द उपलब्ध होगी")}
                <span>•</span>
                {t("18+ only", "केवल 18+")}
              </p>
            </div>
            <div className="hero-features">
              {features.map(({ icon: Icon, title, subtitle }) => (
                <div className="hero-feature" key={title}>
                  <span className="feature-icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <strong>{title}</strong>
                  <span>{subtitle}</span>
                  <i aria-hidden="true" />
                </div>
              ))}
            </div>
            <div className="hero-contact">
              <Link to="/" hash="results">
                <Radio aria-hidden="true" />
                {t("Live results", "लाइव परिणाम")}
              </Link>
              <WhatsAppSupport />
            </div>
          </div>
          <HeroLogo />
        </section>
        <section id="results" className="section-container results-section">
          <div className="section-heading">
            <p className="eyebrow">
              <span />
              {t("STRAIGHT FROM THE MARKETS", "सीधे मार्केट से")}
              <span />
            </p>
            <h2>{t("Live Market Results", "लाइव मार्केट परिणाम")}</h2>
            <p>
              {t(
                "Follow your favourite markets. Find the latest published results and charts.",
                "अपने पसंदीदा मार्केट के नवीनतम प्रकाशित परिणाम और चार्ट देखें।",
              )}
            </p>
          </div>
          <LiveMarkets />
          <div className="text-center">
            <Link to="/charts" className="text-link">
              {t("Explore all market charts", "सभी मार्केट चार्ट देखें")}
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </section>
        <section id="about" className="about-section">
          <div className="section-container about-grid">
            <div>
              <p className="eyebrow">{t("THE MADHUR 777 EXPERIENCE", "MADHUR 777 का अनुभव")}</p>
              <h2>
                {t("All your markets.\nOne simple destination.", "आपके सभी मार्केट।\nएक आसान जगह।")}
              </h2>
              <p>
                {t(
                  "Keep up with published market results and explore Jodi and Panel charts. Madhur 777 brings your market updates together in one place.",
                  "प्रकाशित मार्केट परिणामों से जुड़े रहें और जोड़ी व पैनल चार्ट देखें। Madhur 777 आपके मार्केट अपडेट एक जगह लाता है।",
                )}
              </p>
              <Link to="/charts" className="text-link">
                {t("Discover the charts", "चार्ट देखें")}
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
            <div className="about-features">
              {[
                {
                  icon: Radio,
                  title: t("Published results", "प्रकाशित परिणाम"),
                  body: t(
                    "Market updates with a refresh when you need it.",
                    "ज़रूरत पड़ने पर रीफ़्रेश के साथ मार्केट अपडेट।",
                  ),
                },
                {
                  icon: BarChart3,
                  title: t("Market history", "मार्केट इतिहास"),
                  body: t(
                    "Open each market’s chart from its result card.",
                    "परिणाम कार्ड से हर मार्केट का चार्ट खोलें।",
                  ),
                },
                {
                  icon: Headphones,
                  title: t("Getting started", "शुरुआत करें"),
                  body: t(
                    "App availability and installation steps, all on this page.",
                    "ऐप की उपलब्धता और इंस्टॉलेशन के चरण इसी पेज पर।",
                  ),
                },
              ].map(({ icon: Icon, title, body }) => (
                <div key={title}>
                  <span className="feature-icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="how" className="section-container steps-section">
          <div className="section-heading">
            <p className="eyebrow">{t("GETTING STARTED", "शुरू करें")}</p>
            <h2>{t("Three simple steps", "तीन आसान चरण")}</h2>
          </div>
          <ol className="steps-grid">
            {steps.map(({ icon: Icon, title, body }, index) => (
              <li key={title}>
                <span className="step-number">0{index + 1}</span>
                <Icon aria-hidden="true" />
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
        </section>
        <section id="faq" className="faq-section section-container">
          <div className="section-heading">
            <p className="eyebrow">{t("A LITTLE HELP", "थोड़ी मदद")}</p>
            <h2>{t("Frequently asked questions", "अक्सर पूछे जाने वाले सवाल")}</h2>
          </div>
          <div className="faq-list">
            {questions.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <ArrowDown aria-hidden="true" />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="download-section">
          <div className="section-container">
            <p className="eyebrow">MADHUR 777</p>
            <h2>{t("Your markets, wherever you go.", "आप जहाँ, आपके मार्केट वहाँ।")}</h2>
            <p>
              {APK_URL
                ? t(
                    "Get the Android app and keep your market updates close.",
                    "Android ऐप डाउनलोड करें और मार्केट अपडेट से जुड़े रहें।",
                  )
                : t(
                    "The Android app download is coming soon. Live results and charts are available now.",
                    "Android ऐप डाउनलोड जल्द उपलब्ध होगा। लाइव परिणाम और चार्ट अभी उपलब्ध हैं।",
                  )}
            </p>
            <DownloadBtn big placement="other" />
          </div>
        </section>
      </main>
      <SiteFooter />
      <WhatsAppSupport floating />
    </div>
  );
}
