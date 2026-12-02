import { DocumentTable } from "../../common/InnerPageContent";
import createInnerPage from "../createInnerPage";

export default createInnerPage(
  "Application for Permanent Wage Gradation of Daily Wage Earners",
  ({ page }) => <DocumentTable page={page} />,
);
