"use client";

import Image from "next/image";

const logos = [
  { src: "/logos/sydneytrains.png", alt: "Sydney Trains" },
  { src: "/logos/artc.png", alt: "ARTC" },
  { src: "/logos/johnholland.png", alt: "John Holland" },
  { src: "/logos/ugl.png", alt: "UGL" },
  { src: "/logos/jll.png", alt: "JLL" },
  { src: "/logos/ventia.png", alt: "Ventia" },
  { src: "/logos/australiapost.png", alt: "Australia Post" },
  { src: "/logos/westpac.png", alt: "Westpac" },
  { src: "/logos/nab.png", alt: "NAB" },
  { src: "/logos/kmart.png", alt: "Kmart" },
  { src: "/logos/target.png", alt: "Target" },
  { src: "/logos/coles.png", alt: "Coles" },
  { src: "/logos/legalaid.png", alt: "Legal Aid NSW" },
  { src: "/logos/kathmandu.png", alt: "Kathmandu" },
  { src: "/logos/rayban.png", alt: "Ray-Ban" },
  { src: "/logos/oakley.png", alt: "Oakley" },
  { src: "/logos/babybunting.png", alt: "Baby Bunting" },
  { src: "/logos/lovisa.png", alt: "Lovisa" },
  { src: "/logos/caltex.png", alt: "Caltex" },
  { src: "/logos/readingcinemas.png", alt: "Reading Cinemas" },
];

export default function ClientLogos() {
  return (
    <section className="logo-section">
      <style jsx>{`
        .logo-section {
          background: #ffffff;
          padding: 60px 80px;
        }
        .logo-grid {
          display: grid;
          max-width: 1400px;
          margin: 0 auto;
          align-items: center;
          justify-items: center;
          grid-template-columns: repeat(5, 1fr);
          gap: 48px 40px;
        }
        .logo-item {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          padding: 12px;
        }
        .logo-img {
          max-width: 160px;
          max-height: 80px;
          width: auto;
          height: auto;
          object-fit: contain;
          filter: brightness(1) contrast(1.1);
          transition: filter 0.3s ease, transform 0.3s ease;
        }
        .logo-img:hover {
          filter: brightness(1.2) contrast(1.2);
          transform: scale(1.05);
        }

        /* Mobile Breakpoint */
        @media (max-width: 768px) {
          .logo-section {
            padding: 40px 24px;
          }
          .logo-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 32px 16px;
          }
          .logo-item {
            padding: 8px;
          }
          .logo-img {
            max-width: 120px;
            max-height: 60px;
          }
        }

        /* Tablet Breakpoint (Optional enhancement) */
        @media (min-width: 769px) and (max-width: 1024px) {
          .logo-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
      `}</style>

      <div className="logo-grid">
        {logos.map((logo) => (
          <div key={logo.alt} className="logo-item">
            <img
              src={logo.src}
              alt={logo.alt}
              className="logo-img"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </section>
  );
}