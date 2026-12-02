import { SectionCards } from "../../common/InnerPageContent";
import createInnerPage from "../createInnerPage";

export default createInnerPage("Vision/Mission", ({ page }) => (
  <SectionCards sections={page.sections} />
));
