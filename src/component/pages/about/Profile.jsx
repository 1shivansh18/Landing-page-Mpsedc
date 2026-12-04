import createInnerPage from "../createInnerPage";
import { translate as t } from "../../../translations";

export default createInnerPage("Profile", ({ page, language }) => (

  <div className="row g-4">
    {page.sections.map((section, index) => (
      <div className="col-12" key={section.title}>
        <article className="card inner-content-card h-100">
          <div className="card-body p-4">

        {index === 0 ? (
          <div className="row align-items-center g-4">

            {/* Left Side - Content */}
            <div className="col-lg-7">
              <h2 className="card-title mb-3">
                {section.title}
              </h2>

              <p>{section.text}</p>

              {section.items?.length > 0 && (
                <ul className="inner-list mb-0">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </div>

            {/* Right Side - Image */}
            <div className="col-lg-5">
              {section.image && (
                <img
                  src={section.image}
                  alt={t("Madhya Pradesh Heritage and Tourism", language)}
                  className="img-fluid rounded shadow-sm"
                  style={{
                    width: "100%",
                    height: "350px",
                    objectFit: "fill",
                  }}
                />
              )}
            </div>

          </div>
        ) : index === 1 ? (
          <blockquote className="border-start border-4 border-warning ps-4 mb-0">
            <h2 className="card-title mb-3">
              {section.title}
            </h2>
            <p className="mb-0">{section.text}</p>
          </blockquote>
        ) : (
          <>
            <h2 className="card-title mb-3">
              {section.title}
            </h2>

            <p>{section.text}</p>

            {section.items?.length > 0 && (
              <ul className="inner-list mb-0">
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </>
        )}

      </div>
    </article>
  </div>
))}

  </div>
));