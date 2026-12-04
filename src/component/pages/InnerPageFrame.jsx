import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import { translate as t } from "../../translations";

function PageBreadcrumb({ group, title, language }) {
  return (
    <nav
      aria-label={t("Breadcrumb", language)}
      className="inner-breadcrumb"
    >
      <ol className="breadcrumb mb-0">
        <li className="breadcrumb-item">
          <Link to="/">{t("Home", language)}</Link>
        </li>
        <li className="breadcrumb-item">{t(group, language)}</li>
        <li className="breadcrumb-item active" aria-current="page">
          {t(title, language)}
        </li>
      </ol>
    </nav>
  );
}

export default function InnerPageFrame({ page, children }) {
  const { language } = useTheme();

  useEffect(() => {
    document.title = `${t(page.title, language)} | MPHIDB`;
    return () => {
      document.title = "MPHIDB";
    };
  }, [language, page.title]);

  return (
    <main className="inner-page">
      <div className="container">
        <PageBreadcrumb
          group={page.group}
          title={page.title}
          language={language}
        />
        <header className="inner-page-heading">
          <span className="inner-page-kicker badge rounded-pill">
            {t(page.group, language)}
          </span>
          <h1>{t(page.title, language)}</h1>
          <p>{t(page.description, language)}</p>
        </header>
        <div className="inner-page-content d-flex flex-column gap-3">
          {children}
        </div>
      </div>
    </main>
  );
}
