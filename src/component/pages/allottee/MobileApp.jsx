import { NoticeCard } from "../../common/InnerPageContent";
import createInnerPage from "../createInnerPage";

export default createInnerPage("Mobile App", ({ page }) => (
  <NoticeCard>{page.notice}</NoticeCard>
));
