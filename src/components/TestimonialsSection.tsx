"use client";

import { useLanguage } from "@/context/LanguageContext";

const TESTIMONIAL_KEYS = ["t1", "t2", "t3", "t4", "t5", "t6"] as const;

export default function TestimonialsSection() {
  const { t } = useLanguage();

  return (
    <section id="testimonials" className="section" aria-labelledby="testimonials-heading">
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: "center", maxWidth: 600, margin: "0 auto 4rem" }}>
          <p className="section-label">{t("testimonials.heading")}</p>
          <h2 id="testimonials-heading" className="heading-lg">
            Stories of{" "}
            <span className="gradient-text">Transformation</span>
          </h2>
          <p style={{ color: "var(--text-secondary)", lineHeight: 1.75, marginTop: "1rem", fontSize: "1.0625rem" }}>
            {t("testimonials.sub")}
          </p>
        </div>

        {/* Grid */}
        <div className="testimonials-grid">
          {TESTIMONIAL_KEYS.map((key) => {
            const name = t(`testimonials.${key}Name`);
            const initials = name
              .split(" ")
              .map((part) => part[0] ?? "")
              .join("")
              .slice(0, 2)
              .toUpperCase();

            return (
              <article
                key={key}
                className="glass-card card-3d"
                style={{ padding: "1.75rem" }}
                aria-label={`Review by ${name}`}
              >
                {/* Stars */}
                <div className="stars" aria-label="5 stars" style={{ marginBottom: "1rem" }}>
                  ★★★★★
                </div>

                {/* Quote */}
                <blockquote
                  style={{
                    color: "var(--text-secondary)",
                    fontSize: "0.9375rem",
                    lineHeight: 1.72,
                    fontStyle: "italic",
                    margin: 0,
                    marginBottom: "1.5rem",
                    position: "relative",
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      top: "-0.5rem",
                      left: "-0.25rem",
                      fontSize: "3rem",
                      lineHeight: 1,
                      color: "var(--gold-dim)",
                      fontFamily: "Georgia, serif",
                    }}
                  >
                    "
                  </span>
                  <span style={{ paddingLeft: "1.5rem" }}>
                    {t(`testimonials.${key}Text`)}
                  </span>
                </blockquote>

                {/* Author */}
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <div className="avatar" aria-hidden="true">{initials}</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: "0.9375rem", color: "var(--text-primary)" }}>
                      {name}
                    </div>
                    <div style={{ fontSize: "0.8125rem", color: "var(--text-muted)" }}>
                      {t(`testimonials.${key}Location`)}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
