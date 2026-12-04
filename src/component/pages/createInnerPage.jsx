import { useMemo } from "react";
import InnerPageFrame from "./InnerPageFrame";
import { useTheme } from "../../context/ThemeContext";
import { getInnerPageByTitle } from "../../data/innerPages";
import { translatePageData } from "../../translations";

export default function createInnerPage(title, Content) {
  const page = getInnerPageByTitle(title);

  if (!page) {
    throw new Error(`No inner page data found for "${title}".`);
  }

  function InnerPageRoute() {
    const { language } = useTheme();
    const localizedPage = useMemo(
      () => translatePageData(page, language),
      [language],
    );

    return (
      <InnerPageFrame page={localizedPage}>
        <Content page={localizedPage} language={language} />
      </InnerPageFrame>
    );
  }

  InnerPageRoute.displayName = title.replace(/[^a-zA-Z0-9]/g, "") || "InnerPage";
  return InnerPageRoute;
}
