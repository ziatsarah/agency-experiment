import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import "./globals.css";

// ── Archivo — Display / Heading typeface ──────────────────────────────────
// Variable font with wdth axis enabled for the "Expanded" variant (125%)
// Weights loaded: SemiBold 600 (H3), Bold 700 (H2), Black 900 (H1)
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

// ── Inter — Body / Caption typeface ──────────────────────────────────────
// Weights loaded: Light 300 (Caption), Regular 400 (Body)
const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Agency — Digital Creative Studio",
  description:
    "A boutique digital creative agency building $10,000+ immersive web experiences. Powered by Next.js, Three.js, and Framer Motion.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`h-full ${archivo.variable} ${inter.variable}`}
    >
      <body className="min-h-full bg-onyx text-ghost antialiased font-body">
        {children}
      </body>
    </html>
  );
}
