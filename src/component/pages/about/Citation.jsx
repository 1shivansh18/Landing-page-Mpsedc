import {
  DocumentTable,
  NoticeCard,
} from "../../common/InnerPageContent";
import createInnerPage from "../createInnerPage";

export default createInnerPage("Citation", ({ page }) => (
  <>
    <NoticeCard>{page.notice}</NoticeCard>
    <DocumentTable page={page} />
  </>
));
