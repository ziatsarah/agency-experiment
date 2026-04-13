import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="en" className="h-full">
      <body className="min-h-full bg-onyx text-ghost antialiased">
        {children}
      </body>
    </html>
  );
}
