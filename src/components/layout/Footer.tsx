"use client";

import Link from "next/link";
import Logo from "@/components/common/Logo";
import LanguageSelector from "@/components/common/LanguageSelector";
import { useLanguage } from "@/i18n/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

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
    <footer className="border-t border-black/5 bg-white py-12 text-sm text-ks-text/70">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand and tagline */}
          <div className="md:col-span-2 space-y-3">
            <Logo href="/" />
            <p className="max-w-sm text-xs leading-relaxed text-ks-text/60">
              {t.footer.tagline}
            </p>
            <div className="pt-2 flex items-center gap-2">
              <span className="text-xs font-semibold text-ks-text/50">{t.footer.language}:</span>
              <LanguageSelector />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-ks-green-deep">{t.footer.quickLinks}</h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link href="/" className="transition hover:text-ks-green-deep">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link href="/login" className="transition hover:text-ks-green-deep font-semibold text-ks-green-deep">
                  {t.nav.login}
                </Link>
              </li>
              <li>
                <Link href="/register" className="transition hover:text-ks-green-deep">
                  {t.nav.getStarted}
                </Link>
              </li>
              <li>
                <Link
                  href="#about-us"
                  onClick={(e) => handleScroll(e, "#about-us")}
                  className="transition hover:text-ks-green-deep"
                >
                  {t.nav.aboutUs}
                </Link>
              </li>
            </ul>
          </div>

          {/* Help & Support */}
          <div>
            <h3 className="font-bold text-ks-green-deep">{t.footer.helpSupport}</h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link href="/login" className="transition hover:text-ks-green-deep">
                  {t.help.faq}
                </Link>
              </li>
              <li>
                <Link href="/login" className="transition hover:text-ks-green-deep">
                  {t.footer.contact}
                </Link>
              </li>
              <li>
                <Link href="/login" className="transition hover:text-ks-green-deep">
                  {t.footer.privacy}
                </Link>
              </li>
              <li>
                <Link href="/login" className="transition hover:text-ks-green-deep">
                  {t.footer.terms}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Demo disclaimer notice & copyright */}
        <div className="mt-10 border-t border-black/5 pt-6 text-center">
          <p className="text-xs text-ks-text/50">{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
