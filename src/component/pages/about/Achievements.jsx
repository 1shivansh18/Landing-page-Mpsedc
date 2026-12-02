import {
  NoticeCard,
  RecordCards,
} from "../../common/InnerPageContent";
import createInnerPage from "../createInnerPage";

export default createInnerPage("Achievements", ({ page }) => (
  <>
    <RecordCards
      records={page.achievements}
      nameKey="title"
      detailKey="description"
    />
    <NoticeCard>{page.notice}</NoticeCard>
  </>
));
