import { FaCheckCircle, FaArrowRight } from "react-icons/fa";
import LeadershipCard from "./LeadershipCard";
import { useTheme } from "../../context/ThemeContext";
import { translate as t } from "../../translations";

const leaders = [
  {
    id: 1,
    image: "/images/minister.jpg",
    name: "Dr. Mohan Yadav",
    designation: "Honorable Chief Minister of Madhya Pradersh",
  },
  {
    id: 2,
    image: "/images/chairman.jpg",
    name: "Shri Om Jain",
    designation: "Chairman, MP Housing Board",
  },
  {
    id: 3,
    image: "/images/minister-2.jpg",
    name: "Shri Kailash Vijayvargiya",
    designation: "Minister of Urban Development and Housing",
  },
];

const highlights = [
  "Providing quality housing facilities for all sections of society.",
  "Promoting sustainable and environment-friendly construction.",
  "Developing modern housing and infrastructure projects.",
];

const AboutSection = () => {
  const { language } = useTheme();

  return (
    <section id="about" className="py-5">

      <div className="container">

        <div className="text-center mb-5">
          <span style={{backgroundColor: "var(--primary-color)" , color: "white"}} className="badge px-3 py-2 mb-3 ">
            {t("Welcome to MPHIDB 🏠", language)}
          </span>

          <h2 className="fw-bold text-dark">
            {t("Madhya Pradesh Housing and Infrastructure Development Board", language)}
          </h2>

          <p className="text-secondary mt-2">
            {t("Building better homes and developing better communities.", language)}
          </p>
        </div>

        <div className="row align-items-center-stretch g-4">

          <div className="col-lg-7">
            <div className="bg-white rounded-3 shadow-sm p-4 p-lg-5 h-100">

              <h3 className="h4 fw-bold mb-3">
                {t("About Us", language)}
              </h3>

              <p className="text-secondary lh-lg">
                {t("Madhya Pradesh Housing and Infrastructure Development Board is engaged in the development of housing and infrastructure projects across Madhya Pradesh.", language)}
              </p>

              <p className="text-secondary lh-lg">
                {t("The organization works towards providing quality residential facilities and developing modern infrastructure for different sections of society.", language)}
              </p>

              <div className="mt-4">
                {highlights.map((item, index) => (
                  <div
                    key={index}
                    className="d-flex align-items-start gap-2 mb-3"
                  >
                    <FaCheckCircle className="text-success mt-1 shrink-0" />
                    <span>{t(item, language)}</span>
                  </div>
                ))}
              </div>

              <a href="#" className="btn btn-primary mt-3 px-4 py-2">
                {t("Read More", language)} <FaArrowRight className="ms-2" />
              </a>

            </div>
          </div>


          <div className="col-lg-5">

            <div className="bg-white rounded-3 shadow-sm p-4 h-100 d-flex flex-column">

              <h3 className="h5 fw-bold text-center mb-4">
                {t("Our Leadership", language)}
              </h3>

              <div
                id="leadershipCarousel"
                className="carousel slide"
                data-bs-ride="carousel"
                data-bs-interval="2000"
              >

                <div className="carousel-inner">

                  {leaders.map((leader, index) => (
                    <div
                      key={leader.id}
                      className={`carousel-item ${
                        index === 0 ? "active" : ""
                      }`}
                    >
                      <LeadershipCard
                        image={leader.image}
                        name={leader.name}
                        designation={leader.designation}
                      />
                    </div>
                  ))}

                </div>

                <button
                  className="carousel-control-prev"
                  type="button"
                  data-bs-target="#leadershipCarousel"
                  data-bs-slide="prev"
                  aria-label={t("Previous leader", language)}
                >
                  <span className="carousel-control-prev-icon bg-primary rounded-circle p-3" />
                </button>

                <button
                  className="carousel-control-next"
                  type="button"
                  data-bs-target="#leadershipCarousel"
                  data-bs-slide="next"
                  aria-label={t("Next leader", language)}
                >
                  <span className="carousel-control-next-icon bg-primary rounded-circle p-3" />
                </button>

              </div>

              <div className="d-flex justify-content-center gap-2 mt-3">

                {leaders.map((leader, index) => (
                  <button
                    key={leader.id}
                    type="button"
                    data-bs-target="#leadershipCarousel"
                    data-bs-slide-to={index}
                    className={`border-0 rounded-circle ${
                      index === 0 ? "bg-primary" : "bg-secondary-subtle"
                    }`}
                    style={{ width: "9px", height: "9px" }}
                    aria-label={t("Show leader {index}", language, { index: index + 1 })}
                  />
                ))}

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default AboutSection;