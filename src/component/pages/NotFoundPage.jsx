import { Link } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import { translate as t } from "../../translations";

export default function NotFoundPage() {
  const { language } = useTheme();

  return (
    <main className="inner-page">
      <div className="container">
        <div className="inner-page-content d-flex flex-column gap-3">
          <span className="inner-page-kicker badge rounded-pill">
            {t("Page not found", language)}
          </span>
          <h1>{t("This page is not available", language)}</h1>
          <p>{t("Use the site navigation to open a published section.", language)}</p>
          <Link className="btn inner-primary-button" to="/">
            {t("Return to Home", language)}
          </Link>
        </div>
      </div>
    </main>
  );
}
