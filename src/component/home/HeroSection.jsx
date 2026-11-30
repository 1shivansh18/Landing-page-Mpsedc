import { FaArrowRight } from "react-icons/fa";
import { useTheme } from "../../context/ThemeContext";
import { translate as t } from "../../translations";

const slides = [
  {
    id: 1,
    image: "/images/housing-1.png",
    title: "Building Dreams, Creating Better Homes",
    description:
      "Committed to developing quality housing and sustainable infrastructure across Madhya Pradesh.",
  },
  {
    id: 2,
    image: "/images/housing-2.png",
    title: "Developing Better Communities",
    description:
      "Creating modern residential spaces with better infrastructure and facilities.",
  },
  {
    id: 3,
    image: "/images/housing-3.png",
    title: "A Better Future Starts With a Better Home",
    description:
      "Working towards accessible and sustainable housing opportunities.",
  },
];

const HeroSection = () => {
  const { language } = useTheme();

  return (
    <section>
      <div
        id="heroCarousel"
        className="carousel slide carousel-fade"
        data-bs-ride="carousel"
        data-bs-interval="2000"
      >

        <div className="carousel-indicators">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              data-bs-target="#heroCarousel"
              data-bs-slide-to={index}
              className={index === 0 ? "active" : ""}
              aria-label={t("Slide {index}", language, { index: index + 1 })}
            />
          ))}
        </div>

        <div className="carousel-inner">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`carousel-item ${index === 0 ? "active" : ""}`}
            >

              <img
                src={slide.image}
                className="w-100 object-fit-cover"
                style={{ height: "554px" }}
                alt={t("MP Housing residential development", language)}
              />

              <div
                className="position-absolute top-0 start-0 w-100 h-100"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(17,39,60,0.85), rgba(17,39,60,0.25))",
                }}
              />

              <div className="container position-absolute top-50 start-50 translate-middle">
                <div className="text-white" style={{ maxWidth: "650px" }}>
                  <span className="text-warning fw-semibold text-uppercase small">
                    {t("Madhya Pradesh Housing Board", language)}
                  </span>

                  <h1 className="text-white fw-bold display-5 mt-3">
                    {t(slide.title, language)}
                  </h1>

                  <p className="text-white fs-5 mt-3">
                    {t(slide.description, language)}
                  </p>

                  <div className="d-flex flex-wrap gap-3 mt-4">
                    <a
                      href="#projects"
                      className="btn btn-warning fw-semibold px-4 py-3"
                    >
                      {t("Explore Projects", language)} <FaArrowRight className="ms-4" />
                    </a>

                    <a
                      href="#about"
                      className="btn btn-outline-light fw-semibold px-4 py-3"
                    >
                      {t("Know More", language)}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          className="carousel-control-prev "
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide="prev"
          aria-label={t("Previous slide", language)}
          style={{ width: "8%", left: "25px" }}
        >
          <span className="carousel-control-prev-icon" />
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide="next"
          aria-label={t("Next slide", language)}
          style={{ width: "8%", right: "25px" }}
        >
          <span className="carousel-control-next-icon" />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;