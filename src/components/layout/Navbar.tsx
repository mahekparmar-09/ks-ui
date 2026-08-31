"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, LogIn, UserPlus } from "lucide-react";
import Logo from "@/components/common/Logo";
import LanguageSelector from "@/components/common/LanguageSelector";
import Button from "@/components/common/Button";
import { useLanguage } from "@/i18n/LanguageContext";

export default function Navbar() {
  const { t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "#about-us", label: t.nav.aboutUs },
    { href: "#how-it-works", label: t.nav.howItWorks },
    { href: "/officer/login", label: "Officer Portal" },
    { href: "/login", label: t.nav.help },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const targetId = href.substring(1);
      const elem = document.getElementById(targetId);
      if (elem) {
        elem.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-ks-bg/95 backdrop-blur">
      <div className="mx-auto max-w-[1280px] px-4 py-3 sm:px-6 flex items-center justify-between">
        <Logo href="/" />

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main Navigation">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={(e) => handleScroll(e, link.href)}
              className="text-sm font-semibold text-ks-text/80 transition hover:text-ks-green-deep"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-3 md:flex">
          <LanguageSelector />
        </div>

        {/* Mobile menu trigger */}
        <div className="flex items-center gap-2 md:hidden">

          <LanguageSelector compact />
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 bg-white text-ks-text"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div className="border-b border-black/5 bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  handleScroll(e, link.href);
                }}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold text-ks-text hover:bg-ks-gold-soft hover:text-ks-green-deep"
              >
                {link.label}
              </Link>
            ))}

            <div className="mt-3 pt-3 border-t border-black/5 flex flex-col gap-2">
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 rounded-full border-2 border-ks-green-deep/20 bg-white py-3 text-sm font-bold text-ks-green-deep hover:bg-ks-gold-soft"
              >
                <LogIn className="h-4 w-4" />
                <span>{t.nav.login}</span>
              </Link>

              <Link
                href="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 rounded-full bg-ks-gold-soft py-3 text-sm font-bold text-ks-green-deep"
              >
                <UserPlus className="h-4 w-4" />
                <span>{t.nav.getStarted}</span>
              </Link>


            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
