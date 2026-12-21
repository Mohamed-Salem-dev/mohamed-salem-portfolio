import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Cinzel } from "next/font/google";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import type { Locale } from "@/types/content";
import { SITE_URL, personName } from "@/lib/site";
import { createSeoGraph } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ChatWidget } from "@/components/layout/ChatWidget";
import "../globals.css";

const inter = localFont({
  src: "../../../public/fonts/inter-latin.woff2",
  variable: "--font-inter",
  display: "swap",
  weight: "100 900",
});

const readex = localFont({
  src: "../../../public/fonts/readex-pro-arabic.woff2",
  variable: "--font-readex",
  display: "swap",
  weight: "200 700",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b0d0c" },
    { media: "(prefers-color-scheme: light)", color: "#f5f2ea" },
  ],
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  const canonical = `${SITE_URL}/${locale}`;
  const ogImage = "/images/og/mohamed-salem-og.jpg";

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: t("title"),
      template: `%s | ${personName}`,
    },
    description: t("description"),
    applicationName: personName,
    authors: [{ name: personName, url: SITE_URL }],
    creator: personName,
    publisher: personName,
    keywords:
      locale === "ar"
        ? [
            "محمد سالم",
            "مهندس واجهات أمامية أول",
            "مطور React",
            "مطور Next.js",
            "مطور TypeScript",
            "هندسة واجهات أمامية",
            "مصر",
            "القاهرة",
          ]
        : [
            "Mohamed Salem",
            "Senior Frontend Engineer",
            "Frontend Developer",
            "React.js Developer",
            "Next.js Developer",
            "TypeScript Developer",
            "Frontend Engineer in Egypt",
            "Remote Frontend Developer",
            "Frontend Architecture",
            "Cairo Egypt",
          ],
    icons: {
      icon: "/icons/MS-icon.png",
      shortcut: "/icons/MS-icon.png",
      apple: "/icons/MS-icon.png",
    },
    alternates: {
      canonical,
      languages: {
        en: `${SITE_URL}/en`,
        ar: `${SITE_URL}/ar`,
        "x-default": `${SITE_URL}/en`,
      },
    },
    openGraph: {
      type: "profile",
      locale: locale === "ar" ? "ar_EG" : "en_US",
      alternateLocale: locale === "ar" ? "en_US" : "ar_EG",
      url: canonical,
      siteName: personName,
      title: t("title"),
      description: t("description"),
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: locale === "ar"
            ? "محمد سالم - مهندس واجهات أمامية أول"
            : "Mohamed Salem - Senior Frontend Engineer",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt:
            locale === "ar"
              ? "محمد سالم - مهندس واجهات أمامية أول"
              : "Mohamed Salem - Senior Frontend Engineer",
        },
      ],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    category: "technology",
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "meta" });
  const structuredData = createSeoGraph({
    locale: locale as Locale,
    title: t("title"),
    description: t("description"),
  });

  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      suppressHydrationWarning
      className={`${inter.variable} ${readex.variable} ${cinzel.variable}`}
    >
      <head>
        <JsonLd data={structuredData} />
      </head>
      <body className="min-h-screen bg-bg text-fg antialiased">
        <script
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('theme');var d=t==='dark'||((t===null||t==='system')&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d);document.documentElement.style.colorScheme=d?'dark':'light';}catch(e){}`,
          }}
        />
        <ThemeProvider>
          <NextIntlClientProvider>
            <a href="#main" className="skip-link">
              {locale === "ar" ? "تخطَّ إلى المحتوى" : "Skip to content"}
            </a>
            <Navbar />
            {children}
            <Footer />
            <ChatWidget />
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
