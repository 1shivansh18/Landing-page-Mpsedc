import { PhotoGallery as Gallery } from "../../common/InnerPageContent";
import createInnerPage from "../createInnerPage";

export default createInnerPage("Photo Gallery", ({ page }) => (
  <Gallery images={page.images} />
));
