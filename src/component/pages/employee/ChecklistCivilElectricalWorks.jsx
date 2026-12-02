import { DocumentTable } from "../../common/InnerPageContent";
import createInnerPage from "../createInnerPage";

export default createInnerPage(
  "Checklist (Civil/Electrical Works)",
  ({ page }) => <DocumentTable page={page} />,
);
