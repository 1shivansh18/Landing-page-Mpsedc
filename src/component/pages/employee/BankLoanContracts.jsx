import { DocumentTable } from "../../common/InnerPageContent";
import createInnerPage from "../createInnerPage";

export default createInnerPage(
  "Contracts (MoU) of Various Banks for Loan to the Beneficiaries of the Board",
  ({ page }) => <DocumentTable page={page} />,
);
