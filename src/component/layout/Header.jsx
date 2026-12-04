import Navbar from "./Navbar";
import { FaMoon, FaSun } from "react-icons/fa";
import { useLayoutEffect, useRef } from "react";
import { useTheme } from "../../context/ThemeContext";
import { translate as t } from "../../translations";


const Header = () => {
  const {
    theme,
    toggleTheme,
    language,
    toggleLanguage,
    textSize,
    increaseTextSize,
    decreaseTextSize,
    resetTextSize,
  } = useTheme();
  const topBarRef = useRef(null);

  useLayoutEffect(() => {
    const topBar = topBarRef.current;
    if (!topBar) return;

    const updateTopBarHeight = () => {
      document.documentElement.style.setProperty(
        "--site-topbar-height",
        `${topBar.getBoundingClientRect().height}px`
      );
    };

    updateTopBarHeight();
    const observer = new ResizeObserver(updateTopBarHeight);
    observer.observe(topBar);

    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty("--site-topbar-height");
    };
  }, []);
  
  return (


    <>

      {/* Government Information Bar */}
<div
  ref={topBarRef}
  className="site-header-top text-white py-1"
  style={{ background: "var(--brand-header-bg)" }}
>
  <div className="container d-flex justify-content-between align-items-center flex-wrap gap-2">

    {/* Government Name */}
    <div className="d-flex align-items-center gap-2">
      <span
        className="fw-bold"
        style={{ fontSize: "0.8125rem", color: "#f4c66a" }}
      >
        {t("GOVERNMENT OF MADHYA PRADESH", language)}
      </span>

      <span className="text-white-50">|</span>

      <span className="small">
        {t("Government of Madhya Pradesh", language)}
      </span>
    </div>

    {/* Accessibility Options */}
    <div className="d-flex align-items-center gap-2">

      <span className="small text-white-50 me-1">
        {t("Text Size:", language)}
      </span>

      <button
        type="button"
        className="btn btn-sm btn-outline-light px-2 py-0"
        onClick={increaseTextSize}
        disabled={textSize >= 20}
        aria-label={t("Increase text size", language)}
        aria-disabled={textSize >= 20}
      >
        A+
      </button>

      <button
        type="button"
        className="btn btn-sm btn-outline-light px-2 py-0"
        onClick={resetTextSize}
        aria-label={t("Use default text size", language)}
        aria-pressed={textSize === 16}
      >
        A
      </button>

      <button
        type="button"
        className="btn btn-sm btn-outline-light px-2 py-0"
        onClick={decreaseTextSize}
        disabled={textSize <= 14}
        aria-label={t("Decrease text size", language)}
        aria-disabled={textSize <= 14}
      >
        A-
      </button>

      <span className="text-white-50 mx-1">|</span>

      <button
        type="button"
        className="btn btn-sm btn-outline-light px-2 py-0 d-flex align-items-center gap-1"
        onClick={toggleTheme}
        aria-label={t(
          theme === "light" ? "Switch to dark mode" : "Switch to light mode",
          language
        )}
        aria-pressed={theme === "dark"}
      >
        {theme === "light" ? <FaMoon aria-hidden="true" /> : <FaSun aria-hidden="true" />}
        {t(theme === "light" ? "Dark mode" : "Light mode", language)}
      </button>

      <span className="text-white-50 mx-1">|</span>

      <button
        type="button"
        className="btn btn-sm btn-outline-light px-2 py-0"
        onClick={toggleLanguage}
        aria-label={t(language === "en" ? "Switch to Hindi" : "Switch to English", language)}
        aria-pressed={language === "hi"}
      >
        {language === "en" ? "हिन्दी" : "English"}
      </button>

    </div>

  </div>
</div>

    <header>

      {/* Branding Section */}
      <div
        className="py-2"
        style={{
          background: "var(--brand-header-bg)"
        }}
      >
        <div className="container">

          <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">

            {/* Logo and Board Name */}
            <div className="d-flex align-items-center gap-3">

              <img
                src="/images/mainLogo.png"
                alt={t("MPHIDB Logo", language)}
                style={{
                  width: "75px",
                  height: "75px",
                  objectFit: "contain"
                }}
              />

              <div>
                <span
                  className="fw-semibold"
                  style={{
                    color: "white",
                    fontSize: "1.4375rem",
                  }}
                >
                  {t("Madhya Pradesh", language)}
                </span>

                <h1
                  className="mb-0 fw-bold"
                  style={{
                    color: "#f4c66a",
                    fontSize:
                      "clamp(1.125rem, 2vw, 1.5625rem)",
                  }}
                >
                  {t("Housing and Infrastructure Development Board", language)}
                </h1>
              </div>

            </div>

            {/* Hindi Slogan */}
            <div
              className="fw-bold text-center"
              style={{
    color: "#f4c66a",
    fontFamily: "var(--font-hindi)",
    fontSize: "clamp(1.125rem, 2vw, 1.5625rem)",
  }}
            >
              {t('हम मकान नहीं, "घर" बनाते हैं', language)}
            </div>

          </div>

        </div>
      </div>

    </header>

      {/* Navigation */}
      <Navbar />
    </>
  );
};

export default Header;