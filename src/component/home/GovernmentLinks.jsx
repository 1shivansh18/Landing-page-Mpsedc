import { useEffect, useRef } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

import { useTheme } from "../../context/ThemeContext";
import { translate as t } from "../../translations";

// Government Logos Data
const governmentLogos = [
  {
    id: 1,
    name: "Digital India",
    image: "/images/logo1.jpg",
    link: "#",
  },
  {
    id: 2,
    name: "National Emblem",
    image: "/images/logo2.png",
    link: "#",
  },
  {
    id: 3,
    name: "NIC",
    image: "/images/logo3.png",
    link: "#",
  },
  {
    id: 4,
    name: "DigiLocker",
    image: "/images/logo4.png",
    link: "#",
  },
  {
    id: 5,
    name: "UMANG",
    image: "/images/logo5.png",
    link: "#",
  },
  {
    id: 6,
    name: "G20 India",
    image: "/images/logo6.jpg",
    link: "#",
  },
];

export default function GovernmentLinks() {
  const { language } = useTheme();
  const carouselRef = useRef(null);

  const logos = [...governmentLogos, ...governmentLogos];

  const moveCarousel = (direction) => {
    const container = carouselRef.current;

    if (!container) return;

    const card = container.querySelector(".logo-card");

    if (!card) return;

    const cardWidth = card.offsetWidth + 16;

    container.scrollBy({
      left: direction === "right" ? cardWidth : -cardWidth,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const container = carouselRef.current;

    if (!container) return;

    const card = container.querySelector(".logo-card");

    if (!card) return;

    const cardWidth = card.offsetWidth + 16;
    const originalWidth = cardWidth * governmentLogos.length;

    const interval = setInterval(() => {
      if (container.scrollLeft >= originalWidth - cardWidth) {
        container.scrollLeft -= originalWidth;
      }

      container.scrollBy({
        left: cardWidth,
        behavior: "smooth",
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="py-4"
      style={{
        backgroundColor: "var(--background-color)",
      }}
    >
      <div className="container">

        <div className="d-flex justify-content-between align-items-center mb-3">

          <h5
            className="fw-bold mb-0"
            style={{
              color: "var(--primary-color)",
            }}
          >
            {t("Government Initiatives & Partners", language)}
          </h5>

          {/* <div className="d-flex gap-2">

            <button
              type="button"
              className="btn btn-sm btn-outline-primary"
              onClick={() => moveCarousel("left")}
              aria-label="Previous logos"
            >
              <FaChevronLeft />
            </button>

            <button
              type="button"
              className="btn btn-sm btn-outline-primary"
              onClick={() => moveCarousel("right")}
              aria-label="Next logos"
            >
              <FaChevronRight />
            </button>

          </div> */}
        </div>

        <div
          ref={carouselRef}
          className="d-flex gap-3 overflow-hidden"
        >
          {logos.map((logo, index) => (
            <a
              key={`${logo.id}-${index}`}
              href={logo.link}
              className="logo-card bg-white border rounded-3 shadow-sm d-flex align-items-center justify-content-center p-3"
              style={{
                width: "calc((100% - 64px) / 5)",
                height: "110px",
                flexShrink: 0,
                borderColor: "var(--border-color)",
              }}
            >
              <img
                src={logo.image}
                alt={logo.name}
                className="img-fluid"
                style={{
                  maxWidth: "100%",
                  maxHeight: "75px",
                  objectFit: "contain",
                }}
              />
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}