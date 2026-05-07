"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function CTASection() {
  const { t } = useLanguage();

  return (
    <section className="cta-section" aria-labelledby="cta-heading">
      <div className="container">
        <div className="cta-card">
          {/* Decorative orbs inside the card */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              top: "-60px",
              left: "-60px",
              width: 300,
              height: 300,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(200,168,75,0.15) 0%, transparent 70%)",
              filter: "blur(40px)",
              pointerEvents: "none",
            }}
          />
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              bottom: "-40px",
              right: "-40px",
              width: 250,
              height: 250,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(196,123,136,0.12) 0%, transparent 70%)",
              filter: "blur(40px)",
              pointerEvents: "none",
            }}
          />

          {/* Content */}
          <div style={{ position: "relative", zIndex: 1 }}>
            <span
              aria-hidden="true"
              style={{
                display: "block",
                fontSize: "2.5rem",
                marginBottom: "1.25rem",
                color: "var(--gold)",
              }}
            >
              ✦
            </span>

            <h2
              id="cta-heading"
              className="heading-lg"
              style={{ marginBottom: "1.25rem" }}
            >
              <span className="gradient-text">{t("cta.heading")}</span>
            </h2>

            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "1.0625rem",
                lineHeight: 1.75,
                maxWidth: 560,
                margin: "0 auto 2.5rem",
              }}
            >
              {t("cta.sub")}
            </p>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "1rem",
                flexWrap: "wrap",
              }}
            >
              <a
                href="#pricing"
                className="btn-primary"
                style={{ fontSize: "1rem", padding: "1.05rem 2.5rem" }}
              >
                {t("cta.btn")}
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a
                href="#services"
                className="btn-secondary"
                style={{ fontSize: "1rem", padding: "1.05rem 2.5rem" }}
              >
                {t("cta.secondary")}
              </a>
            </div>

            {/* Bottom trust line */}
            <div
              style={{
                marginTop: "2rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "1.5rem",
                flexWrap: "wrap",
              }}
            >
              {[
                "No commitment required",
                "Free cancellation 48h",
                "Gift vouchers available",
              ].map((item) => (
                <span
                  key={item}
                  style={{
                    fontSize: "0.8125rem",
                    color: "var(--text-muted)",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.375rem",
                  }}
                >
                  <span style={{ color: "var(--gold)" }}>✦</span>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
