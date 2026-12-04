import createInnerPage from "../createInnerPage";
import { translate as t } from "../../../translations";

export default createInnerPage("Office Map", ({ page, language }) => (
  <div className="container my-4">
    {page.image && (
      <img
        src={page.image}
        alt={t("MPHIDB Office Map", language)}
        className="img-fluid rounded shadow-sm"
        style={{
          width: "100%",
          height: "auto",
          objectFit: "contain",
        }}
      />
    )}
  </div>
));
