import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WhatsAppFab } from "@/components/layout/wa-fab";
import { SiteDocument } from "@/components/layout/site-document";
import { siteMetadata } from "@/lib/site-metadata";

export const metadata = siteMetadata;

export default function MainLayout({ children }) {
  return (
    <SiteDocument lang="en">
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppFab />
    </div>
    </SiteDocument>
  );
}
