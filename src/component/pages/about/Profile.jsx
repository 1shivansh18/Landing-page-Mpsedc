import { SectionCards } from "../../common/InnerPageContent";
import createInnerPage from "../createInnerPage";

export default createInnerPage("Profile", ({ page }) => (
  <SectionCards sections={page.sections} />
));
