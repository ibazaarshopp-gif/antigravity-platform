"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import type { Lang } from "@/translations";

const LANGS: { code: Lang; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "fr", label: "FR" },
  { code: "ar", label: "ع" },
];

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="navbar" role="navigation" aria-label="Main navigation">
        {/* Logo */}
        <Link href="/" className="nav-logo gradient-text" aria-label="Antigravity Spa home">
          ✦ ANTIGRAVITY
        </Link>

        {/* Desktop nav links */}
        <ul className="nav-links" role="list">
          <li><a href="#services">{t("nav.services")}</a></li>
          <li><a href="#how-it-works">{t("nav.about")}</a></li>
          <li><a href="#testimonials">Testimonials</a></li>
          <li><a href="#pricing">{t("pricing.heading")}</a></li>
        </ul>

        {/* Desktop right controls */}
        <div
          className="nav-desktop-cta"
          style={{ display: "flex", alignItems: "center", gap: "1rem" }}
        >
          {/* Language switcher */}
          <div className="lang-switcher" role="group" aria-label="Language selector">
            {LANGS.map(({ code, label }) => (
              <button
                key={code}
                className={`lang-btn${lang === code ? " active" : ""}`}
                onClick={() => setLang(code)}
                aria-pressed={lang === code}
                aria-label={`Switch to ${code.toUpperCase()}`}
              >
                {label}
              </button>
            ))}
          </div>

          <a href="#pricing" className="btn-primary" style={{ padding: "0.6rem 1.35rem", fontSize: "0.85rem" }}>
            {t("nav.booking")}
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          className="mobile-menu-btn"
          aria-label="Open menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
        >
          ☰
        </button>
      </nav>

      {/* Mobile nav overlay */}
      <div
        className={`mobile-nav${menuOpen ? " open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <button
          className="mobile-close"
          aria-label="Close menu"
          onClick={() => setMenuOpen(false)}
        >
          ✕
        </button>

        <a href="#services" onClick={() => setMenuOpen(false)}>{t("nav.services")}</a>
        <a href="#how-it-works" onClick={() => setMenuOpen(false)}>{t("nav.about")}</a>
        <a href="#testimonials" onClick={() => setMenuOpen(false)}>Testimonials</a>
        <a href="#pricing" onClick={() => setMenuOpen(false)}>{t("nav.booking")}</a>

        {/* Language switcher in mobile */}
        <div style={{ display: "flex", gap: "0.75rem", marginTop: "1rem" }}>
          {LANGS.map(({ code, label }) => (
            <button
              key={code}
              className={`lang-btn${lang === code ? " active" : ""}`}
              style={{ fontSize: "1rem", padding: "0.5rem 1rem" }}
              onClick={() => { setLang(code); setMenuOpen(false); }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
