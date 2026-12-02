import { DocumentTable } from "../../common/InnerPageContent";
import createInnerPage from "../createInnerPage";

export default createInnerPage("TA Bill Format", ({ page }) => (
  <DocumentTable page={page} />
));
