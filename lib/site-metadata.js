import { SITE } from "@/lib/data";

export const siteMetadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} — Tailor-Made Brazil Travel Agency, Planned by Locals`, template: `%s · ${SITE.name}` },
  description: SITE.description,
  openGraph: {
    title: SITE.name,
    description: SITE.description,
    type: "website",
    url: SITE.url,
  },
  icons: { icon: "/logo.png" },
};
