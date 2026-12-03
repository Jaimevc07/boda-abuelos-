import type { Metadata, Viewport } from "next";
import { Great_Vibes, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const script = Great_Vibes({ weight: "400", subsets: ["latin"], variable: "--font-script" });
const serif = Cormorant_Garamond({
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "Vilma & Luis · Nuestra boda",
  description: "Te invitamos a celebrar nuestra boda el 24 de diciembre.",
  openGraph: {
    title: "Vilma & Luis · Nuestra boda",
    description: "Te invitamos a celebrar nuestra boda el 24 de diciembre.",
    images: ["/fotos/muralla.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#fbf6f1",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${script.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
