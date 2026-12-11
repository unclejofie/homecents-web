import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import Image from "next/image";
import { getAppStoreHref, hasDirectAppStoreListing } from "@/lib/siteConfig";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Home Cents - Family Budgeting Made Simple",
  description: "Simple budgeting designed for busy families. Track expenses, set budgets, and share with your household.",
};

const navLink =
  "rounded-full px-3 py-1.5 text-sm font-medium text-brand transition hover:bg-sky-soft hover:text-ink";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-canvas text-ink min-h-screen flex flex-col antialiased`}>
        {/* Navigation */}
        <nav className="sticky top-0 z-10 border-b border-line bg-white/85 backdrop-blur">
          <div className="max-w-5xl mx-auto px-4 py-3">
            <div className="flex items-center justify-between">
              <Link href="/" className="flex items-center gap-2.5 text-xl font-bold text-ink">
                <Image
                  src="/icon.png"
                  alt=""
                  width={36}
                  height={36}
                  className="rounded-xl"
                  priority
                />
                Home Cents
              </Link>
              <div className="flex items-center gap-1">
                <Link href="/" className={navLink}>
                  Home
                </Link>
                <Link href="/reset-password" className={`${navLink} hidden sm:inline-block`}>
                  Reset Password
                </Link>
                <Link href="/support" className={navLink}>
                  Support
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1">{children}</main>

        {/* Footer */}
        <footer className="bg-ink text-sky-soft">
          <div className="max-w-5xl mx-auto px-4 py-10">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-center md:text-left">
                <p className="font-semibold text-white">Home Cents Family Budgeting</p>
                <p className="text-sm text-line">Simple budgeting for busy families</p>
              </div>
              <div className="flex flex-wrap justify-center gap-6 text-sm">
                <a
                  href={getAppStoreHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition"
                >
                  {hasDirectAppStoreListing() ? "App Store" : "Find on App Store"}
                </a>
                <Link href="/privacy" className="hover:text-white transition">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="hover:text-white transition">
                  Terms of Service
                </Link>
                <Link href="/support" className="hover:text-white transition">
                  Support
                </Link>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-white/15 text-center text-sm text-line">
              © 2026 Joseph Lamoreaux. All rights reserved.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
