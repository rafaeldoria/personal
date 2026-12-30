import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { defaultLocale, locales, translate } from "@/i18n/config";

export const alt = site.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export const generateStaticParams = () => locales.map((lang) => ({ lang }));

type ImageProps = { params: Promise<{ lang: string }> };

export default async function OpenGraphImage({ params }: ImageProps) {
  const { lang } = await params;
  const locale = locales.find((item) => item === lang) ?? defaultLocale;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: 80,
          color: "#f7f3fa",
          backgroundColor: "#0d070f",
          backgroundImage: "linear-gradient(160deg, #4a23b8 0%, #6d1a78 28%, #0d070f 62%)",
        }}
      >
        <div style={{ fontSize: 96 }}>{site.name}</div>
        <div style={{ fontSize: 40, marginTop: 16, color: "#c6a8ff" }}>
          {`${translate(site.title, locale)}, ${translate(site.specialty, locale)}`}
        </div>
        <div style={{ fontSize: 30, marginTop: 16, color: "#b9adc4" }}>{translate(site.location, locale)}</div>
      </div>
    ),
    size,
  );
}
