import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "@/app/globals.css";
import { ContactClickTracker } from "@/components/layout/contact-click-tracker";
import { JsonLd, organizationLd, websiteLd } from "@/lib/seo";

const serif = localFont({
  src: [
    { path: "../../app/fonts/cormorant-garamond-latin.woff2", weight: "400 600", style: "normal" },
    { path: "../../app/fonts/cormorant-garamond-italic-latin.woff2", weight: "400 600", style: "italic" },
  ],
  variable: "--font-serif",
  display: "swap",
});
const sans = localFont({
  src: "../../app/fonts/quicksand-latin.woff2",
  weight: "400 700",
  variable: "--font-sans",
  display: "swap",
});

// Renders <html lang> on the server, so crawlers that don't run JavaScript
// (GPTBot, ClaudeBot, PerplexityBot…) see the right language for every page.
export function SiteDocument({ lang = "en", children }) {
  return (
    <html lang={lang} className={`${serif.variable} ${sans.variable}`}>
      <body>
        <JsonLd data={organizationLd}/>
        <JsonLd data={websiteLd}/>
        {children}
        <Analytics />
        <ContactClickTracker />
      </body>
    </html>
  );
}
