import {
  NoticeCard,
  RecordCards,
} from "../../common/InnerPageContent";
import createInnerPage from "../createInnerPage";

export default createInnerPage("Our Leadership", ({ page }) => (
  <>
    <RecordCards
      records={page.leaders}
      nameKey="name"
      detailKey="designation"
    />
    <NoticeCard>{page.notice}</NoticeCard>
  </>
));
