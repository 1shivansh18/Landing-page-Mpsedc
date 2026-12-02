import { NoticeCard } from "../../common/InnerPageContent";
import createInnerPage from "../createInnerPage";

export default createInnerPage("PAN Number", ({ page }) => (
  <NoticeCard>{page.notice}</NoticeCard>
));
