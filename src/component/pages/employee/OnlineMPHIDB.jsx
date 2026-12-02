import {
  NoticeCard,
  WorkspaceCard,
} from "../../common/InnerPageContent";
import createInnerPage from "../createInnerPage";

export default createInnerPage("Online MPHIDB", ({ page }) => (
  <>
    <NoticeCard>{page.notice}</NoticeCard>
    <WorkspaceCard />
  </>
));
