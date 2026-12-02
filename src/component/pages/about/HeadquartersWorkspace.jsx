import {
  NoticeCard,
  WorkspaceCard,
} from "../../common/InnerPageContent";
import createInnerPage from "../createInnerPage";

export default createInnerPage("Headquarters Workspace", ({ page }) => (
  <>
    <NoticeCard>{page.notice}</NoticeCard>
    <WorkspaceCard />
  </>
));
