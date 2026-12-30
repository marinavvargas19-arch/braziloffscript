import { SiteDocument } from "@/components/layout/site-document";
import MainChrome from "@/components/layout/main-chrome";
import { siteMetadata } from "@/lib/site-metadata";

export const metadata = siteMetadata;

export default function MainLayout({ children }) {
  return (
    <SiteDocument lang="en">
      <MainChrome>{children}</MainChrome>
    </SiteDocument>
  );
}
