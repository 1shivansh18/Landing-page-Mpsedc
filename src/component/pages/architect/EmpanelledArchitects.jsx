import {
  NoticeCard,
  RecordCards,
} from "../../common/InnerPageContent";
import createInnerPage from "../createInnerPage";

export default createInnerPage("List of Empanelled Architects", ({ page }) => (
  <>
    <RecordCards
      records={page.architects}
      nameKey="name"
      detailKey="firm"
    />
    <NoticeCard>{page.notice}</NoticeCard>
  </>
));
