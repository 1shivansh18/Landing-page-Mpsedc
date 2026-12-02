import {
  NoticeCard,
  SectionCards,
} from "../../common/InnerPageContent";
import createInnerPage from "../createInnerPage";

export default createInnerPage("Lok Seva Guarantee Services", ({ page }) => (
  <>
    <SectionCards sections={page.sections} />
    <NoticeCard>{page.notice}</NoticeCard>
  </>
));
