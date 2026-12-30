import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist } from "next/font/google";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { LocaleSwitch } from "@/components/locale-switch";
import { links, site } from "@/content/site";
import { ui } from "@/content/ui";
import { localeInfo, locales } from "@/i18n/config";
import { getI18n } from "@/i18n/server";
import "../globals.css";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"] });

export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();

  return {
    metadataBase: new URL(site.url),
    title: {
      default: `${site.name} | ${t(site.title)}`,
      template: `%s | ${site.name}`,
    },
    description: t(site.description),
    authors: [{ name: site.name, url: links.linkedin }],
    openGraph: { type: "website", siteName: site.name, locale: localeInfo[locale].openGraph },
    twitter: { card: "summary_large_image" },
  };
}

export const viewport: Viewport = { themeColor: "#0d070f" };

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const { locale, t } = await getI18n();

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: t(site.title),
    description: t(site.description),
    url: site.url,
    email: `mailto:${links.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Belo Horizonte", addressCountry: "BR" },
    sameAs: [links.linkedin, links.github],
  };

  return (
    <html lang={localeInfo[locale].tag} className={`${geist.variable} ${bricolage.variable} antialiased`}>
      <body className="relative flex min-h-dvh flex-col overflow-x-clip">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <a
          href="#content"
          className="sr-only z-20 rounded-lg bg-brand px-4 py-2 focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          {t(ui.skipToContent)}
        </a>
        <div className="aurora" aria-hidden />
        <LocaleSwitch locale={locale} />
        <Header />
        <main id="content" className="relative mx-auto w-full max-w-5xl flex-1 px-5 sm:px-8">
          {children}
        </main>
        <Contact />
        <Footer />
      </body>
    </html>
  );
}
