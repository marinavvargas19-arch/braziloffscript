import { SiteDocument } from "@/components/layout/site-document";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { NotFoundContent } from "@/components/not-found-content";

export const metadata = { title: "Page not found · Brazil Off Script", robots: { index: false } };

export default function GlobalNotFound() {
  return (
    <SiteDocument lang="en">
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1"><NotFoundContent /></main>
        <Footer />
      </div>
    </SiteDocument>
  );
}
