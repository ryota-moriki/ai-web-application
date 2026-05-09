import type { Metadata } from "next";
import { Cormorant_Garamond, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Atelier — AI Writing",
  description: "言葉を、もっと自由に。",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="ja"
      className={`${cormorant.variable} ${instrument.variable} ${jetbrains.variable}`}
    >
      <body>
        <header
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            zIndex: 50,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "20px 48px",
            borderBottom: "1px solid var(--border-light)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            background: "rgba(14, 12, 9, 0.85)",
          }}
        >
          <Link
            href="/"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "1.2rem",
              fontWeight: 400,
              letterSpacing: "0.08em",
              color: "var(--text)",
              textDecoration: "none",
            }}
          >
            Atelier
          </Link>

          <nav style={{ display: "flex", gap: "36px", alignItems: "center" }}>
            <Link href="/blog" className="nav-link">Blog</Link>
            <Link href="/email" className="nav-link">Email</Link>
            <Link href="/summary" className="nav-link">Summary</Link>
          </nav>
        </header>

        <main style={{ paddingTop: "62px", minHeight: "100vh" }}>
          {children}
        </main>
      </body>
    </html>
  );
}
