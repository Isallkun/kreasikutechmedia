import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://kreasiku-techmedia.vercel.app"),
  title: {
    default: "CV. Kreasiku Techmedia — #1 Solusi Digital dari Pasuruan",
    template: "%s • Kreasiku Techmedia",
  },
  description: "Software house lokal untuk UMKM, desa, dan komunitas. Cepat, rapi, transparan, siap deploy tanpa ribet.",
  authors: [{ name: "Kreasiku Techmedia" }],
  openGraph: {
    title: "CV. Kreasiku Techmedia — #1 Solusi Digital dari Pasuruan",
    description: "Software house lokal dari Pasuruan. Website & aplikasi untuk UMKM, Desa, Komunitas.",
    url: "https://kreasiku-techmedia.vercel.app",
    siteName: "Kreasiku Techmedia",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
    locale: "id_ID",
    type: "website",
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-slate-50 text-slate-900">
        {children}
        <script
          type="application/ld+json"
          // JSON-LD basic organization schema
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "CV. Kreasiku Techmedia",
              url: "https://kreasiku-techmedia.vercel.app",
              logo: "https://kreasiku-techmedia.vercel.app/favicon.svg",
              sameAs: ["https://instagram.com/kreasikutechmedia"],
              address: {
                "@type": "PostalAddress",
                addressLocality: "Pasuruan",
                addressRegion: "Jawa Timur",
                addressCountry: "ID",
              },
            }),
          }}
        />
      </body>
    </html>
  );
}
