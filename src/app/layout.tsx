import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Career Paths Hub",
    template: "%s | Career Paths Hub",
  },
  description:
    "Rutas de aprendizaje gratuitas para conseguir tu primer empleo en tecnología, datos, ciberseguridad y atención al cliente bilingüe.",
  keywords: [
    "rutas de aprendizaje",
    "primer empleo",
    "web developer junior",
    "data analyst",
    "cybersecurity analyst",
    "call center bilingue",
  ],
  authors: [{ name: "Career Paths Hub" }],
  openGraph: {
    title: "Career Paths Hub",
    description:
      "Rutas prácticas y gratuitas para conseguir tu primer empleo en áreas entry-level.",
    type: "website",
    locale: "es",
    siteName: "Career Paths Hub",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen bg-slate-50 font-sans text-slate-950 antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
