// Header, footer and WhatsApp button around every regular page.
// scripts/localize-site.mjs turns this file into the PT/FR/IT chrome layouts,
// so it must stay free of <html>/<body> (those live in the root layouts).
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WhatsAppFab } from "@/components/layout/wa-fab";

export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}
