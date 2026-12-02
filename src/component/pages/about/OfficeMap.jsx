import {
  LocationCards,
  NoticeCard,
} from "../../common/InnerPageContent";
import createInnerPage from "../createInnerPage";

export default createInnerPage("Office Map", ({ page }) => (
  <>
    <LocationCards locations={page.officeLocations} />
    <NoticeCard>{page.notice}</NoticeCard>
  </>
));
