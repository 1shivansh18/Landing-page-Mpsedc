import {
  DocumentTable,
  NoticeCard,
} from "../../common/InnerPageContent";
import createInnerPage from "../createInnerPage";

export default createInnerPage("Registration/Offer", ({ page }) => (
  <>
    <NoticeCard>{page.notice}</NoticeCard>
    <DocumentTable page={page} />
  </>
));
