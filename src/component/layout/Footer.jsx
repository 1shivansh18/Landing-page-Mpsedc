import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaTwitter,
  FaPhoneAlt,
  FaEnvelope,
  FaGlobe,
  FaExternalLinkAlt,
  FaBuilding,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import { translate as t } from "../../translations";

export default function Footer() {
  const { language } = useTheme();
  const quickLinks = [
    { label: "Home", to: "/" },
    { label: "About Us", to: "/about/profile" },
    { label: "Our Projects", to: "/#projects" },
    { label: "Running Schemes", to: "/#whats-new" },
    { label: "What's New", to: "/#whats-new" },
    { label: "E-Tender", to: "/tender/reg-e-tender" },
    { label: "Contact Us", to: "/#footer" },
  ];

  const citizenServices = [
    "Online Property Registration",
    "Apply for Housing Schemes",
    "Property Booking",
    "Online Payment",
    "Track Application Status",
    "Applicant Login",
    "Frequently Asked Questions",
  ];

  return (
    <footer id="footer" style={{ backgroundColor: "var(--primary-color)" }}>

      <div className="container py-5">
        <div className="row g-4">

          <div className="col-lg-3 col-md-6">
            <h5 className="fw-bold text-white mb-3">
              {t("Madhya Pradesh Housing Board", language)}
            </h5>

            <div
              className="mb-3"
              style={{
                width: "55px",
                height: "3px",
                backgroundColor: "var(--secondary-color)",
              }}
            />

            <p className="text-white-50 small lh-lg">
              {t("Madhya Pradesh Housing and Infrastructure Development Board is dedicated to planned housing development and infrastructure facilities across Madhya Pradesh.", language)}
            </p>

            <p className="text-white-50 small lh-lg">
              {t("The Board works towards providing housing opportunities and developing residential schemes for citizens.", language)}
            </p>

            <div className="d-flex gap-3 mt-3">
              <a href="#" className="text-white">
                <FaFacebookF />
              </a>
              <a href="#" className="text-white">
                <FaInstagram />
              </a>
              <a href="#" className="text-white">
                <FaTwitter />
              </a>
              <a href="#" className="text-white">
                <FaYoutube />
              </a>
            </div>
          </div>

          <div className="col-lg-3 col-md-6">
            <h6 className="fw-bold text-white mb-3">
              {t("Citizen Services", language)}
            </h6>

            <div
              className="mb-3"
              style={{
                width: "45px",
                height: "3px",
                backgroundColor: "var(--secondary-color)",
              }}
            />

            <ul className="list-unstyled">
              {citizenServices.map((item) => (
                <li key={item} className="mb-3">
                  <a
                    href="https://mphidb.mponline.gov.in/PORTAL/Services/HousingBoard/MPHIDB_Index.aspx"
                    target="_blank"
                    rel="noreferrer"
                    className="text-white-50 text-decoration-none small"
                  >
                    <FaExternalLinkAlt className="me-2" size={10} />
                    {t(item, language)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h6 className="fw-bold text-white mb-3">
              {t("Quick Links", language)}
            </h6>

            <div
              className="mb-3"
              style={{
                width: "45px",
                height: "3px",
                backgroundColor: "var(--secondary-color)",
              }}
            />

            <ul className="list-unstyled">
              {quickLinks.map((item) => (
                <li key={item.label} className="mb-3">
                  <Link
                    to={item.to}
                    className="text-white-50 text-decoration-none small"
                  >
                    {t(item.label, language)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h6 className="fw-bold text-white mb-3">
              {t("Contact Information", language)}
            </h6>

            <div
              className="mb-3"
              style={{
                width: "45px",
                height: "3px",
                backgroundColor: "var(--secondary-color)",
              }}
            />

            <div className="d-flex gap-3 mb-4">
              <FaBuilding className="text-white mt-1" />

              <p className="text-white-50 small mb-0 lh-lg">
                {t("Corporate Office,", language)}{" "}
                {t("DB City Corporate Park,", language)}{" "}
                {t("Arera Hills, MP Nagar,", language)}{" "}
                {t("Bhopal, Madhya Pradesh.", language)}
              </p>
            </div>

            <div className="d-flex gap-3 mb-4">
              <FaPhoneAlt className="text-white mt-1" />

              <div>
                <p className="text-white-50 small mb-1">
                  {t("Customer Care", language)}
                </p>

                <a
                  href="tel:07556720200"
                  className="text-white text-decoration-none small"
                >
                  0755-6720200
                </a>
              </div>
            </div>

            <div className="d-flex gap-3 mb-4">
              <FaEnvelope className="text-white mt-1" />

              <div>
                <p className="text-white-50 small mb-1">
                  {t("Email Support", language)}
                </p>

                <span className="text-white-50 small">
                  {t("Official Email Support", language)}
                </span>
              </div>
            </div>

            <div className="d-flex gap-3">
              <FaGlobe className="text-white mt-1" />

              <div>
                <p className="text-white-50 small mb-1">
                  {t("Official Website", language)}
                </p>

                <a
                  href="https://mphousing.mp.gov.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-white text-decoration-none small"
                >
                  {t("Visit Website", language)}
                  <FaExternalLinkAlt className="ms-2" size={10} />
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Government Portals */}
      <div
        className="py-3"
        style={{
          backgroundColor: "rgba(0, 0, 0, 0.15)",
          borderTop: "1px solid rgba(255,255,255,0.15)",
        }}
      >
        <div className="container">
          <div className="row align-items-center g-3">

            <div className="col-md-3">
              <h6 className="text-white fw-bold mb-0">
                {t("Government Portals", language)}
              </h6>
            </div>

            <div className="col-md-9">
              <div className="d-flex flex-wrap gap-4">

                <a
                  href="https://www.mp.gov.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-white-50 small text-decoration-none"
                >
                  {t("MP Government", language)}
                </a>

                <a
                  href="https://www.mponline.gov.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-white-50 small text-decoration-none"
                >
                  MPOnline
                </a>

                <a
                  href="https://mptenders.gov.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-white-50 small text-decoration-none"
                >
                  {t("MP e-Tender", language)}
                </a>

                <a
                  href="https://www.india.gov.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-white-50 small text-decoration-none"
                >
                  {t("National Portal of India", language)}
                </a>

              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Copyright */}
      <div
        className="py-3"
        style={{
          backgroundColor: "#183653",
          borderTop: "1px solid rgba(255,255,255,0.15)",
        }}
      >
        <div className="container">
          <div className="row align-items-center text-center text-md-start g-2">

            <div className="col-md-7">
              <p className="text-white-50 small mb-0">
                © {new Date().getFullYear()}{" "}
                {t("Madhya Pradesh Housing and Infrastructure Development Board", language)}.{" "}
                {t("All Rights Reserved.", language)}
              </p>
            </div>

            <div className="col-md-5 text-md-end">
              <p className="text-white-50 small mb-0">
                {t("Government of Madhya Pradesh", language)}
              </p>
            </div>

          </div>
        </div>
      </div>

    </footer>
  );
}