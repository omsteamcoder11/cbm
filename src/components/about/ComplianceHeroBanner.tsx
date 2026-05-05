export default function ComplianceHeroBanner() {
  return (
    <>
      <section
        className="compliance-hero-banner"
        style={{
          position: "relative",
          width: "100%",
          overflow: "hidden",
          height: "520px",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url('/images/compliance.jpg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.2) 100%)",
          }}
        />
        <div
          className="banner-title"
          style={{
            position: "absolute",
            bottom: "40px",
            left: "64px",
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            className="banner-bar"
            style={{
              width: "4px",
              height: "56px",
              backgroundColor: "#6abf4b",
              borderRadius: "999px",
              flexShrink: 0,
            }}
          />
          <h1
            style={{
              fontSize: "clamp(28px, 5vw, 56px)",
              fontWeight: "900",
              color: "#ffffff",
              letterSpacing: "-0.5px",
              margin: 0,
              lineHeight: "1.1",
            }}
          >
            Compliance & Certification
          </h1>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .compliance-hero-banner {
            height: 320px !important;
          }
          .banner-title {
            bottom: 24px !important;
            left: 20px !important;
            gap: 10px !important;
          }
          .banner-bar {
            height: 36px !important;
          }
        }
        @media (max-width: 480px) {
          .compliance-hero-banner {
            height: 260px !important;
          }
          .banner-title {
            bottom: 18px !important;
            left: 16px !important;
          }
        }
      `}</style>
    </>
  );
}