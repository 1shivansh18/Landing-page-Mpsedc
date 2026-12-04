import { SectionCards } from "../../common/InnerPageContent";
import createInnerPage from "../createInnerPage";
import { translate as t } from "../../../translations";

export default createInnerPage("Vision/Mission", ({ page, language }) => (
  <div className="container-fluid px-3">
    <div className="row g-4 align-items-stretch">

      {/* Content - 50% */}
      <div className="col-lg-7 vision-mission-sections">
        <SectionCards sections={page.sections} />
      </div>

      {/* Image - 50% */}
      <div className="col-lg-5">
        {page.image && (
          <div className="vision-mission-image">
            <img
              src={page.image}
              alt={t("Vision and Mission", language)}
            />
          </div>
        )}
      </div>

    </div>
  </div>
));