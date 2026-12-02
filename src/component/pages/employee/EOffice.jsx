import {
  NoticeCard,
  WorkspaceCard,
} from "../../common/InnerPageContent";
import createInnerPage from "../createInnerPage";

export default createInnerPage("E-Office", ({ page }) => (
  <>
    <NoticeCard>{page.notice}</NoticeCard>
    <WorkspaceCard />
  </>
));
