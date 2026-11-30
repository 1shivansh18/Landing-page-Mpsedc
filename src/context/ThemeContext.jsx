import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem("language") || "en";
  });
  const [textSize, setTextSize] = useState(() => {
    return localStorage.getItem("textSize") || "16px";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem("language", language);
  }, [language]);

  useEffect(() => {
    document.documentElement.style.fontSize = textSize;
    localStorage.setItem("textSize", textSize);
  }, [textSize]);

  const toggleTheme = () => {
    setTheme((prev) => prev === "light" ? "dark" : "light");
  };

  const toggleLanguage = () => {
    setLanguage((prev) => prev === "en" ? "hi" : "en");
  };

  return (
    <ThemeContext.Provider
      value={{ theme, toggleTheme, language, toggleLanguage, textSize, setTextSize }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);