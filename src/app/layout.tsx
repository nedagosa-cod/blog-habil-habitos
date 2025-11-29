import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title:
    "Hábitos para hombres: estilo, cuidado personal, salud y productividad.",
  description:
    "Aprende 10 hábitos comprobados para oler bien todo el día sin depender solo del perfume. Rutina, alimentos, higiene, productos recomendados y checklist descargable.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${inter.variable} ${playfairDisplay.variable} font-sans antialiased relative h-full w-full bg-white`}
      >
        <div className="fixed h-full w-full bg-[radial-gradient(#cacccf_1px,transparent_1px)] bg-size-[16px_16px] mask-[radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] -z-1"></div>

        <Navbar />
        {children}
      </body>
    </html>
  );
}
