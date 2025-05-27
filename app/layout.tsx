import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navigation from "./components/Navigation";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Cuadrice Dublu Riglate în Arhitectură",
  description: "Explorează intersecția dintre matematică și arhitectură prin studiul suprafețelor cuadrice dublu riglate - hiperboloizi și paraboloizi hiperbolici în construcții moderne.",
  keywords: "cuadrice dublu riglate, hiperboloid, paraboloid hiperbolic, arhitectură, matematică, geometrie, Gaudí, Sagrada Família, Gara Predeal",
  authors: [{ name: "Proiect Educațional" }],
  openGraph: {
    title: "Cuadrice Dublu Riglate în Arhitectură",
    description: "Unde matematica întâlnește frumusețea structurală",
    type: "website",
    locale: "ro_RO",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro">
      <body className={`${inter.variable} font-sans antialiased`}>
        <Navigation />
        <main>{children}</main>
      </body>
    </html>
  );
}
