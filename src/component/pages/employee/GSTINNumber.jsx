import { NoticeCard } from "../../common/InnerPageContent";
import createInnerPage from "../createInnerPage";

export default createInnerPage("GSTIN Number", ({ page }) => (
  <NoticeCard>{page.notice}</NoticeCard>
));
