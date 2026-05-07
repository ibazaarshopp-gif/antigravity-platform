"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer-grid">
          {/* Brand column */}
          <div>
            <Link href="/" className="nav-logo gradient-text" style={{ display: "inline-block", marginBottom: "1rem", textDecoration: "none", fontSize: "1.1rem", fontWeight: 800, letterSpacing: "0.04em" }}>
              ✦ ANTIGRAVITY
            </Link>
            <p
              style={{
                color: "var(--text-muted)",
                fontSize: "0.875rem",
                lineHeight: 1.75,
                maxWidth: 300,
                marginBottom: "1.5rem",
              }}
            >
              {t("footer.tagline")}
            </p>

            {/* Social icons */}
            <div style={{ display: "flex", gap: "0.75rem" }}>
              {[
                { label: "Instagram", icon: "◈" },
                { label: "Facebook",  icon: "◎" },
                { label: "Pinterest", icon: "✦" },
              ].map(({ label, icon }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    border: "1px solid var(--border-subtle)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--text-muted)",
                    textDecoration: "none",
                    fontSize: "1rem",
                    transition: "border-color 0.2s ease, color 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "var(--gold)";
                    e.currentTarget.style.color = "var(--gold)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "var(--border-subtle)";
                    e.currentTarget.style.color = "var(--text-muted)";
                  }}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Treatments */}
          <div>
            <h3 style={{ fontSize: "0.8125rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-primary)", marginBottom: "1.25rem" }}>
              {t("footer.treatments")}
            </h3>
            <nav aria-label="Treatments navigation">
              {(["t1", "t2", "t3", "t4", "t5"] as const).map((key) => (
                <a key={key} href="#services" className="footer-link">
                  {t(`footer.${key}`)}
                </a>
              ))}
            </nav>
          </div>

          {/* About */}
          <div>
            <h3 style={{ fontSize: "0.8125rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-primary)", marginBottom: "1.25rem" }}>
              {t("footer.about")}
            </h3>
            <nav aria-label="About navigation">
              {(["a1", "a2", "a3", "a4"] as const).map((key) => (
                <a key={key} href="#" className="footer-link">
                  {t(`footer.${key}`)}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 style={{ fontSize: "0.8125rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-primary)", marginBottom: "1.25rem" }}>
              {t("footer.contact")}
            </h3>
            <nav aria-label="Contact navigation">
              {(["c1", "c2", "c3", "c4"] as const).map((key) => (
                <a key={key} href="#" className="footer-link">
                  {t(`footer.${key}`)}
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            marginTop: "3rem",
            paddingTop: "1.5rem",
            borderTop: "1px solid var(--border-subtle)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <p style={{ fontSize: "0.8125rem", color: "var(--text-muted)" }}>
            {t("footer.copyright")}
          </p>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            <a href="#" className="footer-link">{t("footer.privacy")}</a>
            <a href="#" className="footer-link">{t("footer.terms")}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
