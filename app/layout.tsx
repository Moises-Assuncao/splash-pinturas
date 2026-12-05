import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/lib/site";

const title = "Pintura residencial, comercial e industrial em Manaus | Splash Pinturas";
const description = "Splash Pinturas: pintura interna e externa, texturas, grafiato e acabamentos especiais em Manaus. Peça seu orçamento pelo WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title, description,
  alternates: { canonical: "/" },
  openGraph: { title, description, type: "website", locale: "pt_BR", siteName: site.name, images: ["/logo.webp"] },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

// SEO local: só Manaus (igual ao Google Meu Negócio).
const jsonLd = {
  "@context": "https://schema.org", "@type": "HousePainter", name: site.name, url: site.url,
  telephone: `+${site.whatsapp}`, image: `${site.url}/logo.webp`,
  address: { "@type": "PostalAddress", streetAddress: site.address.street, addressLocality: site.address.city, addressRegion: site.address.state, postalCode: site.address.zip, addressCountry: "BR" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,800&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
