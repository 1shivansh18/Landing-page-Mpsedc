import {
  NoticeCard,
  ServiceButton,
  TenderTable,
} from "../../common/InnerPageContent";
import createInnerPage from "../createInnerPage";

export default createInnerPage("Reg/E-Tender", ({ page }) => (
  <>
    <NoticeCard>{page.notice}</NoticeCard>
    <TenderTable page={page} />
    <ServiceButton link={page.externalLink} />
  </>
));
