import InnerPageFrame from "./InnerPageFrame";
import { getInnerPageByTitle } from "../../data/innerPages";

export default function createInnerPage(title, Content) {
  const page = getInnerPageByTitle(title);

  if (!page) {
    throw new Error(`No inner page data found for "${title}".`);
  }

  function InnerPageRoute() {
    return (
      <InnerPageFrame page={page}>
        <Content page={page} />
      </InnerPageFrame>
    );
  }

  InnerPageRoute.displayName = title.replace(/[^a-zA-Z0-9]/g, "") || "InnerPage";
  return InnerPageRoute;
}
