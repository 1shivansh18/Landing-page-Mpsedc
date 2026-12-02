import {
  FaqAccordion,
  NoticeCard,
} from "../../common/InnerPageContent";
import createInnerPage from "../createInnerPage";

export default createInnerPage("FAQs", ({ page }) => (
  <>
    <NoticeCard>{page.notice}</NoticeCard>
    <FaqAccordion title={page.title} faqs={page.faqs} />
  </>
));
