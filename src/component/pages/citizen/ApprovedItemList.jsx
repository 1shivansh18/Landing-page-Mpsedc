import createInnerPage from "../createInnerPage";

export default createInnerPage("Approved Item List", ({ page }) => (
  <div className="container">

    {/* Page Introduction */}
    <div className="card inner-content-card border-0 mb-4">
      <div className="card-body p-4">
        <h2 className="card-title mb-3">{page.title}</h2>
        <p className="text-muted mb-0">{page.description}</p>
      </div>
    </div>

    {/* Approved Items Categories */}
    <div className="row g-4">
      {page.sections?.map((section, index) => (
        <div className="col-md-6" key={index}>
          <div className="card inner-content-card h-100">
            <div className="card-body p-4">

              <h4 className="card-title mb-3">
                {section.title}
              </h4>

              <p>{section.text}</p>

              <ul className="inner-list mb-0">
                {section.items?.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>

            </div>
          </div>
        </div>
      ))}
    </div>

  </div>
));
