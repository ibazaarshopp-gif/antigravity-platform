"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export default function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="hero" aria-labelledby="hero-heading">
      {/* Background grid */}
      <div className="hero-grid" aria-hidden="true" />

      {/* Glow orbs */}
      <div
        className="orb orb-gold animate-pulse-gold"
        aria-hidden="true"
        style={{ top: "5%", left: "-15%", opacity: 0.7 }}
      />
      <div
        className="orb orb-rose animate-pulse-gold"
        aria-hidden="true"
        style={{ bottom: "0%", right: "-12%", opacity: 0.6, animationDelay: "2s" }}
      />
      <div
        className="orb orb-sage animate-pulse-gold"
        aria-hidden="true"
        style={{ top: "40%", right: "5%", opacity: 0.4, animationDelay: "1s" }}
      />

      <div className="container" style={{ position: "relative", zIndex: 1, width: "100%" }}>
        {/* Badge */}
        <div className="hero-badge-wrap">
          <span className="badge">
            <span aria-hidden="true">✦</span>
            {t("hero.badge")}
          </span>
        </div>

        {/* Heading */}
        <h1 id="hero-heading" className="heading-xl">
          {t("hero.heading1")}{" "}
          <span className="gradient-text">{t("hero.heading2")}</span>
          <br />
          <span className="shimmer-text">{t("hero.heading3")}</span>
        </h1>

        {/* Subtext */}
        <p className="hero-sub">{t("hero.sub")}</p>

        {/* CTA row */}
        <div className="hero-cta">
          <a href="#pricing" className="btn-primary" style={{ fontSize: "1rem", padding: "1.05rem 2.4rem" }}>
            {t("hero.cta")}
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a href="#services" className="btn-secondary" style={{ fontSize: "1rem", padding: "1.05rem 2.4rem" }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
              <path d="M6.5 5.5l4 2.5-4 2.5V5.5z" fill="currentColor" />
            </svg>
            {t("hero.ctaSecondary")}
          </a>
        </div>

        {/* Trust signals */}
        <div
          style={{
            marginTop: "2.25rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "1.5rem",
            flexWrap: "wrap",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <div style={{ display: "flex" }}>
              {["S", "F", "A", "E", "C"].map((initial, i) => (
                <div
                  key={initial}
                  className="avatar"
                  style={{ width: 30, height: 30, fontSize: "0.7rem", marginLeft: i === 0 ? 0 : -8, border: "2px solid var(--bg-base)" }}
                >
                  {initial}
                </div>
              ))}
            </div>
            <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
              <strong style={{ color: "var(--text-primary)" }}>{t("hero.trust1")}</strong>
            </span>
          </div>

          <div style={{ width: 1, height: 22, background: "var(--border-subtle)" }} />

          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
            <span className="stars">★★★★★</span>
            <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
              <strong style={{ color: "var(--text-primary)" }}>{t("hero.trust2")}</strong>
            </span>
          </div>

          <div style={{ width: 1, height: 22, background: "var(--border-subtle)" }} />

          <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
            ✦ {t("hero.trust3")}
          </span>
        </div>

        {/* Hero 3D image */}
        <div className="hero-image-wrap" style={{ marginTop: "3.5rem" }}>
          <div className="hero-image-frame">
            <Image
              src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=85"
              alt="Antigravity Spa — serene wellness sanctuary interior"
              width={1200}
              height={480}
              priority
              style={{ width: "100%", height: "480px", objectFit: "cover" }}
            />
            <div className="hero-image-frame-overlay" aria-hidden="true" />

            {/* Floating stat cards */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                bottom: "2rem",
                left: "2rem",
                background: "rgba(8,6,5,0.85)",
                backdropFilter: "blur(16px)",
                border: "1px solid rgba(200,168,75,0.25)",
                borderRadius: "var(--radius-md)",
                padding: "0.875rem 1.25rem",
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
              }}
            >
              <div style={{ fontSize: "1.75rem" }}>✦</div>
              <div>
                <div style={{ fontSize: "1.125rem", fontWeight: 800, color: "var(--gold-light)", letterSpacing: "-0.03em" }}>
                  98%
                </div>
                <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Satisfaction Rate</div>
              </div>
            </div>

            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                bottom: "2rem",
                right: "2rem",
                background: "rgba(8,6,5,0.85)",
                backdropFilter: "blur(16px)",
                border: "1px solid rgba(196,123,136,0.25)",
                borderRadius: "var(--radius-md)",
                padding: "0.875rem 1.25rem",
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
              }}
            >
              <span className="stars">★★★★★</span>
              <div>
                <div style={{ fontSize: "1.125rem", fontWeight: 800, color: "var(--text-primary)", letterSpacing: "-0.03em" }}>
                  4.9/5
                </div>
                <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Guest Rating</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
