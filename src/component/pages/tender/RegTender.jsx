import {
  
  ServiceButton
  
} from "../../common/InnerPageContent";
import createInnerPage from "../createInnerPage";

export default createInnerPage("Reg/E-Tender", ({ page }) => (
  <>
    <ServiceButton link={page.externalLink} />
  </>
));
