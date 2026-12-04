import { FaHome } from "react-icons/fa";
import { Link, NavLink } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import { translate as t } from "../../translations";
import {
  getInnerPageByTitle,
  navigationItems,
} from "../../data/innerPages";

const Navbar = () => {
  const { language } = useTheme();

  return (
    <nav className="navbar navbar-expand-lg main-navbar">
      <div className="container">

        <Link className="navbar-brand d-lg-none" to="/">
          {t("Madhya Pradesh Housing Board", language)}
        </Link>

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
              <NavLink className="nav-link" to="/" end>
                <FaHome className="me-1" />
                {t("Home", language)}
              </NavLink>
            </li>

            {navigationItems.map((item) => (
              <li className="nav-item dropdown" key={item.label}>
                <button
                  className="nav-link dropdown-toggle border-0"
                  type="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  {t(item.label, language)}
                </button>

                <ul className="dropdown-menu">
                  {item.children.map((child) => {
                    const page = getInnerPageByTitle(child);
                    if (!page) {
                      throw new Error(`No route configured for "${child}".`);
                    }

                    return (
                      <li key={child}>
                        <NavLink
                          className="dropdown-item"
                          to={page.path}
                        >
                          {t(child, language)}
                        </NavLink>
                      </li>
                    );
                  })}
                </ul>
              </li>
            ))}

          </ul>

          <div className="navbar-actions ms-lg-auto d-flex gap-2">
            <a href="https://mphousing.mp.gov.in/gis_mphidb/Home" target="_blank" className="btn booking-btn">
              {t("Bookings Open", language)}
            </a>

            <a href="https://www.mphousing.in/" target="_blank" className="btn old-site-btn">
              {t("Old Site ↗", language)}
            </a>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;