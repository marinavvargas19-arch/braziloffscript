import { SiteDocument } from "@/components/layout/site-document";
import { siteMetadata } from "@/lib/site-metadata";

export const metadata = siteMetadata;

export default function Layout({ children }) {
  return <SiteDocument lang="pt-BR">{children}</SiteDocument>;
}
