import { SectionCards } from "../../common/InnerPageContent";
import createInnerPage from "../createInnerPage";

export default createInnerPage("Activities", ({ page }) => (
  <SectionCards sections={page.sections} />
));
