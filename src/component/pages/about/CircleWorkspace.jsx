import {
  NoticeCard,
  WorkspaceCard,
} from "../../common/InnerPageContent";
import createInnerPage from "../createInnerPage";

export default createInnerPage("Circle Workspace", ({ page }) => (
  <>
    <NoticeCard>{page.notice}</NoticeCard>
    <WorkspaceCard />
  </>
));
