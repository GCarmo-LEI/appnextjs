import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import Relogio from "@/components/Relogio/Relogio";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "React & Next.js",
  description: "Lab DIW",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const data = 2026;

  return (
  <html lang="pt">
    <body className="flex flex-col justify-start gap-4 py-8 px-20 items-center min-h-screen">
      <header className="flex flex-col items-center ">
        <h1>React & Next.js</h1>
        <nav className="flex flex-wrap justify-center gap-4">
          <Link href="/" className="hover:underline underline-offset-4">Intro</Link>
          <Link href="/sobre" className="hover:underline underline-offset-4">Sobre</Link>
          <Link href="/caracteristicas" className="hover:underline underline-offset-4">Características</Link>
          <Link href="/tecnologias" className="hover:underline underline-offset-4">Tecnologias</Link>
          <Link href="/contador" className="hover:underline underline-offset-4">Contador</Link>
          <Link href="/input" className="hover:underline underline-offset-4">Input</Link>
          <Link href="/produtos" className="hover:underline underline-offset-4">Produtos</Link>
        </nav>
      </header>

      <main className="bg-blue-200 p-5 rounded-2xl max-w-2xl w-full flex-1 text-black">
        {children}
      </main>

      <footer>DIW {data} · <Relogio /></footer>
    </body>
  </html>
);
}