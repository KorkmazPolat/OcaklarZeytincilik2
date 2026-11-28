import { getSiteUrl, isIndexable } from "@/lib/site-url";
import type { Metadata, Viewport } from "next";
import OrderProvider from "@/components/order/OrderProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";
import "./globals.css";
import "./fonts.css";
const siteUrl = getSiteUrl();
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl ?? "http://localhost:3000"),
  applicationName: "Ocaklar Zeytincilik",
  robots: { index: isIndexable(), follow: true },
  openGraph: {
    siteName: "Ocaklar Zeytincilik",
    locale: "tr_TR",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  title: "Ocaklar Zeytincilik | Balıkesir'in Doğal Lezzetleri",
  description:
    "Ocaklar, Balıkesir'den sofralarınıza doğal zeytin, zeytinyağı, sabun ve peynir ürünleri.",
};
export const viewport: Viewport = { themeColor: "#ffffff" };
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="tr"
      data-scroll-behavior="smooth"
      className="h-full antialiased"
    >
      <body className="flex min-h-full flex-col font-sans">
        <OrderProvider>
          <a href="#main-content" className="skip-link">
            İçeriğe geç
          </a>
          <Navbar />
          <main id="main-content" tabIndex={-1} className="flex-1">
            {children}
          </main>
          <Footer />
          <WhatsAppFloat />
        </OrderProvider>
      </body>
    </html>
  );
}
