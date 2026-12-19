import { homeLanguages } from "@/lib/i18n";
import HomePage from "@/app/(main)/page";

export default function SpanishHomePage() {
  return <HomePage locale="es" />;
}

export const metadata = {
  title: "Agencia de viajes a medida por Brasil",
  description: "Agencia local en Brasil que diseña viajes privados y a medida: Río, Bahía, la Amazonía, el Pantanal, los Lençóis Maranhenses y más. El Brasil real, para ti.",
  alternates: {
    canonical: "/es",
    languages: homeLanguages,
  },
};
