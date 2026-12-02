import { DocumentTable } from "../../common/InnerPageContent";
import createInnerPage from "../createInnerPage";

export default createInnerPage(
  "Invoice Format for Suppliers/Service Providers",
  ({ page }) => <DocumentTable page={page} />,
);
