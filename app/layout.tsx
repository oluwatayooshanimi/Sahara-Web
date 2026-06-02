import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sahara-group.com"),
  title: {
    default: "Sahara Group | Powering progress responsibly",
    template: "%s | Sahara Group",
  },
  description: "Sahara Group is an energy and infrastructure business focused on powering progress responsibly.",
  openGraph: {
    title: "Sahara Group",
    description: "Powering progress responsibly across energy and infrastructure.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <a href="#main-content" className="focus-ring fixed left-3 top-3 z-50 -translate-y-20 bg-cream px-4 py-3 text-sm font-bold transition focus:translate-y-0">Skip to content</a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
