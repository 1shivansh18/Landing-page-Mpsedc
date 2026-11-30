import { FaHome } from "react-icons/fa";
import { useTheme } from "../../context/ThemeContext";
import { translate as t } from "../../translations";

const navigationItems = [
  {
    label: "About Us",
    children: ["Introduction", "Vision & Mission"],
  },
  {
    label: "Allottee Corner",
    children: ["Allottee Login", "Payment Details"],
  },
  {
    label: "Employee Corner",
    children: ["Employee Login"],
  },
  {
    label: "Citizen Corner",
    children: ["Citizen Services"],
  },
  {
    label: "Reg/E-Tender",
    children: ["Registration", "Tenders"],
  },
  {
    label: "Architect",
    children: ["Architect Services"],
  },
];

const Navbar = () => {
  const { language } = useTheme();

  return (
    <nav className="navbar navbar-expand-lg main-navbar">
      <div className="container">

        <a className="navbar-brand d-lg-none" href="/">
          {t("Madhya Pradesh Housing Board", language)}
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavigation"
          aria-controls="mainNavigation"
          aria-expanded="false"
          aria-label={t("Toggle navigation", language)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNavigation">

          <ul className="navbar-nav align-items-lg-center">

            <li className="nav-item">
              <a className="nav-link" href="/">
                <FaHome className="me-1" />
                {t("Home", language)}
              </a>
            </li>

            {navigationItems.map((item) => (
              <li className="nav-item dropdown" key={item.label}>
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  {t(item.label, language)}
                </a>

                <ul className="dropdown-menu">
                  {item.children.map((child) => (
                    <li key={child}>
                      <a className="dropdown-item" href="#">
                        {t(child, language)}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            ))}

          </ul>

          <div className="navbar-actions ms-lg-auto d-flex gap-2">
            <a href="#" className="btn booking-btn">
              {t("Bookings Open", language)}
            </a>

            <a href="#" className="btn old-site-btn">
              {t("Old Site ↗", language)}
            </a>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;