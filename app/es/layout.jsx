import { SiteDocument } from "@/components/layout/site-document";
import { siteMetadata } from "@/lib/site-metadata";
import { SpanishChrome } from "@/components/layout/spanish-chrome";

export const metadata = {
  ...siteMetadata,
  title: {
    default: "Brazil Off Script — Viajes a medida por Brasil",
    template: "%s · Brazil Off Script",
  },
  description: "Viajes a medida por Brasil, diseñados por expertos en Brasil.",
  other: { "content-language": "es-ES" },
};

export default function SpanishLayout({ children }) {
  return <SiteDocument lang="es-ES"><SpanishChrome>{children}</SpanishChrome></SiteDocument>;
}
