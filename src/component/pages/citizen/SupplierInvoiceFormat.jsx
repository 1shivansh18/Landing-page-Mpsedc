// import { DocumentTable } from "../../common/InnerPageContent";
// import createInnerPage from "../createInnerPage";

// export default createInnerPage(
//   "Invoice Format for Suppliers/Service Providers",
//   ({ page }) => <DocumentTable page={page} />,
// );


import createInnerPage from "../createInnerPage";

export default createInnerPage(
  "Invoice Format for Suppliers/Service Providers",
  ({ page }) => (
    <div className="container">
      <div className="card inner-content-card border-0">
        <div className="card-body p-4">

          <h2 className="card-title mb-4">
            {page.title}
          </h2>

          {page.description && (
            <p className="text-muted mb-4">
              {page.description}
            </p>
          )}

          {page.sections?.map((section, index) => (
            <section className="mb-4" key={index}>
              <h4 className="fw-bold mb-3">
                {section.title}
              </h4>

              <p className="lh-lg">
                {section.text}
              </p>

              {section.items?.length > 0 && (
                <ul className="inner-list">
                  {section.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

        </div>
      </div>
    </div>
  ),
);

