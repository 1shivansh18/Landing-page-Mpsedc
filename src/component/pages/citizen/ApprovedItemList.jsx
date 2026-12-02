import { DocumentTable } from "../../common/InnerPageContent";
import createInnerPage from "../createInnerPage";

export default createInnerPage("Approved Item List", ({ page }) => (
  <DocumentTable page={page} />
));
