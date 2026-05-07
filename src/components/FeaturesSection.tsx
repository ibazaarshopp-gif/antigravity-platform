"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

const SERVICE_IMAGES = [
  {
    key: "s1",
    src: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=600&q=80",
    alt: "Deep tissue massage therapy",
    icon: "◈",
  },
  {
    key: "s2",
    src: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=600&q=80",
    alt: "Hammam ritual bath ceremony",
    icon: "◎",
  },
  {
    key: "s3",
    src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=80",
    alt: "Luminous facial treatment",
    icon: "✦",
  },
  {
    key: "s4",
    src: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=600&q=80",
    alt: "Hydrotherapy spa pool",
    icon: "◇",
  },
  {
    key: "s5",
    src: "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&w=600&q=80",
    alt: "Couples private retreat suite",
    icon: "❧",
  },
  {
    key: "s6",
    src: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=600&q=80",
    alt: "Aromatherapy essential oils and candles",
    icon: "⊕",
  },
];

export default function FeaturesSection() {
  const { t } = useLanguage();

  return (
    <section id="services" className="section" aria-labelledby="services-heading">
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: "center", maxWidth: 680, margin: "0 auto 4rem" }}>
          <p className="section-label">{t("services.heading")}</p>
          <h2 id="services-heading" className="heading-lg">
            Handcrafted{" "}
            <span className="gradient-text">Wellness Rituals</span>
          </h2>
          <p style={{ color: "var(--text-secondary)", lineHeight: 1.75, marginTop: "1rem", fontSize: "1.0625rem" }}>
            {t("services.sub")}
          </p>
        </div>

        {/* Services grid */}
        <div className="services-grid">
          {SERVICE_IMAGES.map(({ key, src, alt, icon }) => (
            <article
              key={key}
              className="service-card card-3d"
              aria-label={t(`services.${key}Title`)}
            >
              {/* Image */}
              <div style={{ position: "relative", overflow: "hidden" }}>
                <Image
                  src={src}
                  alt={alt}
                  width={600}
                  height={220}
                  style={{ width: "100%", height: "220px", objectFit: "cover", display: "block" }}
                />
                <div className="service-card-overlay" aria-hidden="true" />
                {/* Icon badge */}
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: "1rem",
                    right: "1rem",
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    background: "rgba(8,6,5,0.75)",
                    backdropFilter: "blur(8px)",
                    border: "1px solid rgba(200,168,75,0.3)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1rem",
                    color: "var(--gold-light)",
                  }}
                >
                  {icon}
                </div>
              </div>

              {/* Body */}
              <div className="service-card-body">
                <h3
                  className="heading-md"
                  style={{ fontSize: "1.0625rem", marginBottom: "0.625rem", color: "var(--text-primary)" }}
                >
                  {t(`services.${key}Title`)}
                </h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.7 }}>
                  {t(`services.${key}Desc`)}
                </p>
                <a
                  href="#pricing"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.25rem",
                    marginTop: "1.1rem",
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    color: "var(--gold)",
                    textDecoration: "none",
                    transition: "color 0.2s ease, gap 0.2s ease",
                  }}
                >
                  {t("services.learnMore")}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
