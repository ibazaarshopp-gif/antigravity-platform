"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function PricingSection() {
  const { t } = useLanguage();

  const plans = [
    {
      key: "p1",
      popular: false,
      features: [
        t("pricing.p1F1"),
        t("pricing.p1F2"),
        t("pricing.p1F3"),
        t("pricing.p1F4"),
      ],
    },
    {
      key: "p2",
      popular: true,
      features: [
        t("pricing.p2F1"),
        t("pricing.p2F2"),
        t("pricing.p2F3"),
        t("pricing.p2F4"),
        t("pricing.p2F5"),
      ],
    },
    {
      key: "p3",
      popular: false,
      features: [
        t("pricing.p3F1"),
        t("pricing.p3F2"),
        t("pricing.p3F3"),
        t("pricing.p3F4"),
        t("pricing.p3F5"),
        t("pricing.p3F6"),
      ],
    },
  ];

  return (
    <section id="pricing" className="section" aria-labelledby="pricing-heading">
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: "center", maxWidth: 620, margin: "0 auto 4rem" }}>
          <p className="section-label">{t("pricing.heading")}</p>
          <h2 id="pricing-heading" className="heading-lg">
            Choose Your{" "}
            <span className="gradient-text">Sanctuary</span>
          </h2>
          <p style={{ color: "var(--text-secondary)", lineHeight: 1.75, marginTop: "1rem", fontSize: "1.0625rem" }}>
            {t("pricing.sub")}
          </p>
        </div>

        {/* Plans grid */}
        <div className="pricing-grid">
          {plans.map(({ key, popular, features }) => (
            <article
              key={key}
              className={`glass-card card-3d${popular ? " pricing-popular" : ""}`}
              style={{ padding: "2.25rem 2rem" }}
              aria-label={t(`pricing.${key}Name`)}
            >
              {popular && (
                <div style={{ marginBottom: "1.25rem" }}>
                  <span className="badge badge-rose">{t("pricing.popular")}</span>
                </div>
              )}

              <div style={{ marginBottom: "1.5rem" }}>
                <h3
                  className="heading-md"
                  style={{ fontSize: "1.375rem", marginBottom: "0.25rem" }}
                >
                  {t(`pricing.${key}Name`)}
                </h3>
                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    gap: "0.375rem",
                    marginTop: "1rem",
                  }}
                >
                  <span
                    style={{
                      fontSize: "2.75rem",
                      fontWeight: 800,
                      letterSpacing: "-0.04em",
                      color: popular ? "var(--gold-light)" : "var(--text-primary)",
                    }}
                  >
                    {t(`pricing.${key}Price`)}
                  </span>
                  <span style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
                    {t(`pricing.${key}Period`)}
                  </span>
                </div>
              </div>

              <div className="progress-bar" style={{ marginBottom: "1.75rem" }}>
                <div
                  className="progress-fill"
                  style={{ width: key === "p1" ? "33%" : key === "p2" ? "66%" : "100%" }}
                />
              </div>

              <ul className="check-list" style={{ marginBottom: "2rem" }}>
                {features.map((feature) => (
                  <li key={feature}>
                    <span className="check-icon" aria-hidden="true">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#"
                className={popular ? "btn-primary" : "btn-secondary"}
                style={{ width: "100%", justifyContent: "center", fontWeight: 700 }}
              >
                {t("pricing.cta")}
              </a>
            </article>
          ))}
        </div>

        {/* Footnote */}
        <p
          style={{
            textAlign: "center",
            marginTop: "2.5rem",
            fontSize: "0.875rem",
            color: "var(--text-muted)",
          }}
        >
          All packages include complimentary herbal tea service, luxe amenities, and our signature welcome ritual. ✦ Gift vouchers available.
        </p>
      </div>
    </section>
  );
}
