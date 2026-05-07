"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function SocialProofSection() {
  const { t } = useLanguage();

  const stats = [
    { val: t("stats.s1Val"), label: t("stats.s1Label"), icon: "✦" },
    { val: t("stats.s2Val"), label: t("stats.s2Label"), icon: "◈" },
    { val: t("stats.s3Val"), label: t("stats.s3Label"), icon: "◎" },
    { val: t("stats.s4Val"), label: t("stats.s4Label"), icon: "❧" },
  ];

  const steps = [
    { num: "01", title: t("steps.s1Title"), desc: t("steps.s1Desc"), icon: "◎" },
    { num: "02", title: t("steps.s2Title"), desc: t("steps.s2Desc"), icon: "✦" },
    { num: "03", title: t("steps.s3Title"), desc: t("steps.s3Desc"), icon: "❧" },
  ];

  return (
    <section id="how-it-works" className="section" aria-labelledby="proof-heading">
      <div className="container">
        {/* Stats strip */}
        <div className="stats-strip" role="list">
          {stats.map(({ val, label, icon }) => (
            <div key={label} className="stat-cell" role="listitem">
              <div aria-hidden="true" style={{ fontSize: "1.5rem", marginBottom: "0.625rem", color: "var(--gold)" }}>
                {icon}
              </div>
              <div className="stat-number gradient-text">{val}</div>
              <div style={{ color: "var(--text-muted)", fontSize: "0.875rem", marginTop: "0.375rem", fontWeight: 500, letterSpacing: "0.04em", textTransform: "uppercase" }}>
                {label}
              </div>
            </div>
          ))}
        </div>

        {/* How it works */}
        <div style={{ marginTop: "6rem", textAlign: "center" }}>
          <p className="section-label">Experience</p>
          <h2 id="proof-heading" className="heading-lg">
            {t("steps.heading")}
          </h2>
        </div>

        <div className="steps-grid">
          {steps.map(({ num, title, desc, icon }) => (
            <article key={num} className="glass-card card-3d" style={{ padding: "2rem" }} aria-label={title}>
              <div className="step-number" aria-hidden="true">{icon}</div>
              <div style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.1em", color: "var(--text-muted)", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                Step {num}
              </div>
              <h3 className="heading-md" style={{ fontSize: "1.125rem", marginBottom: "0.75rem" }}>{title}</h3>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.9375rem", lineHeight: 1.72 }}>{desc}</p>
              <div
                aria-hidden="true"
                style={{
                  marginTop: "1.5rem", height: 3, borderRadius: 2,
                  background: "linear-gradient(90deg, var(--gold), var(--rose))",
                  width: `${num === "01" ? 33 : num === "02" ? 66 : 100}%`,
                  opacity: 0.6,
                }}
              />
            </article>
          ))}
        </div>

        {/* Trust logos */}
        <div className="logo-strip" style={{ marginTop: "5rem" }}>
          <p style={{ fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-muted)" }}>
            As featured in
          </p>
          <div className="logo-scroll" role="list">
            {["Vogue", "Forbes", "Condé Nast", "Harper's Bazaar", "Tatler"].map((name) => (
              <span key={name} className="logo-item" role="listitem">{name}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
