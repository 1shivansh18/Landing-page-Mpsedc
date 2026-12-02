import { DocumentTable } from "../../common/InnerPageContent";
import createInnerPage from "../createInnerPage";

export default createInnerPage(
  "Life Certificate to be Submitted by the Pensioner's",
  ({ page }) => <DocumentTable page={page} />,
);
