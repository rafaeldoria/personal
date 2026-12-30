import type { MetadataRoute } from "next";
import { navigation, site } from "@/content/site";
import { localeInfo, localePath, locales } from "@/i18n/config";

export default function sitemap(): MetadataRoute.Sitemap {
  return navigation.flatMap(({ href }) => {
    const versions = locales.map((locale) => ({
      tag: localeInfo[locale].tag,
      url: new URL(localePath(href, locale), site.url).toString(),
    }));
    const languages = Object.fromEntries(versions.map(({ tag, url }) => [tag, url]));

    return versions.map(({ url }) => ({ url, alternates: { languages } }));
  });
}
