import { SITE } from "@/lib/data";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";

export const siteMetadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} — Tailor-Made Brazil Travel Agency, Planned by Locals`, template: `%s · ${SITE.name}` },
  description: SITE.description,
  // Fallback preview for pages without their own: every shared link gets a photo.
  openGraph: {
    title: SITE.name,
    description: SITE.description,
    type: "website",
    siteName: SITE.name,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: "summary_large_image", images: [DEFAULT_OG_IMAGE] },
  icons: { icon: "/logo.png" },
};
