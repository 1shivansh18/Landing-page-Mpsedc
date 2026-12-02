import { ServiceButton } from "../../common/InnerPageContent";
import createInnerPage from "../createInnerPage";

export default createInnerPage("Payment Allottee Portal", ({ page }) => (
  <ServiceButton link={page.externalLink} />
));
