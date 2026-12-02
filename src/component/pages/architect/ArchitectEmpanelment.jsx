import {
  NoticeCard,
  SectionCards,
} from "../../common/InnerPageContent";
import createInnerPage from "../createInnerPage";

export default createInnerPage("Empanelment Architects", ({ page }) => (
  <>
    <SectionCards sections={page.sections} />
    <NoticeCard>{page.notice}</NoticeCard>
  </>
));
