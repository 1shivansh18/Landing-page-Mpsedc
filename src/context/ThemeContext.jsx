import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
} from "react";

const ThemeContext = createContext();

const TEXT_SIZE_KEY = "textSize";
const DEFAULT_TEXT_SIZE = 16;
const MIN_TEXT_SIZE = 14;
const MAX_TEXT_SIZE = 20;
const TEXT_SIZE_STEP = 2;

const getSavedTextSize = () => {
  const savedSize = Number.parseFloat(localStorage.getItem(TEXT_SIZE_KEY) ?? "");
  if (!Number.isFinite(savedSize)) return DEFAULT_TEXT_SIZE;

  const clampedSize = Math.min(
    MAX_TEXT_SIZE,
    Math.max(MIN_TEXT_SIZE, savedSize),
  );

  return (
    MIN_TEXT_SIZE +
    Math.round((clampedSize - MIN_TEXT_SIZE) / TEXT_SIZE_STEP) * TEXT_SIZE_STEP
  );
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem("language") || "en";
  });
  const [textSize, setTextSize] = useState(getSavedTextSize);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem("language", language);
  }, [language]);

  useLayoutEffect(() => {
    document.documentElement.style.setProperty(
      "--global-font-size",
      `${textSize}px`,
    );
    localStorage.setItem(TEXT_SIZE_KEY, String(textSize));
  }, [textSize]);

  const increaseTextSize = () => {
    setTextSize((currentSize) =>
      Math.min(MAX_TEXT_SIZE, currentSize + TEXT_SIZE_STEP),
    );
  };

  const decreaseTextSize = () => {
    setTextSize((currentSize) =>
      Math.max(MIN_TEXT_SIZE, currentSize - TEXT_SIZE_STEP),
    );
  };

  const resetTextSize = () => setTextSize(DEFAULT_TEXT_SIZE);

  const toggleTheme = () => {
    setTheme((prev) => prev === "light" ? "dark" : "light");
  };

  const toggleLanguage = () => {
    setLanguage((prev) => prev === "en" ? "hi" : "en");
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
        language,
        toggleLanguage,
        textSize,
        increaseTextSize,
        decreaseTextSize,
        resetTextSize,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);