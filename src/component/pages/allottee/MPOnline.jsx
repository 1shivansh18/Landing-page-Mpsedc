import { ServiceButton } from "../../common/InnerPageContent";
import createInnerPage from "../createInnerPage";

export default createInnerPage("MP Online", ({ page }) => (
  <ServiceButton link={page.externalLink} />
));
