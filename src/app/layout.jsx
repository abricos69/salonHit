import "./globals.css";
import { Playfair_Display, Manrope } from "next/font/google";
import { LanguageProvider } from "@/lib/i18n";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const display = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  weight: ["600", "700"],
  variable: "--font-display",
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const TITLE = "Салон краси «Хіт» — перукарня та манікюр на Оболоні, Київ";
const DESCRIPTION =
  "Салон краси «Хіт» на Оболоні (Київ): жіночі, чоловічі та дитячі стрижки, фарбування, манікюр, педикюр, солярій, татуаж. Запис за телефоном та у месенджерах.";

export const metadata = {
  metadataBase: new URL("https://salon-hit.example"),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "uk_UA",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Салон краси «Хіт»",
  },
};

export const viewport = {
  themeColor: "#fbf8f3",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="uk" className={`${display.variable} ${sans.variable}`}>
      <body className="font-sans">
        <LanguageProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
