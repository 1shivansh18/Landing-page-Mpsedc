import { useEffect, useMemo, useState } from "react";
import {
  FaArrowRight,
  FaExternalLinkAlt,
  FaFileAlt,
  FaMapMarkerAlt,
  FaSearch,
  FaTimes,
} from "react-icons/fa";
import { slugifyPageTitle } from "../../data/innerPages";

export function NoticeCard({ children }) {
  if (!children) return null;

  return (
    <div className="alert inner-notice mb-0" role="status">
      <FaFileAlt aria-hidden="true" />
      <p>{children}</p>
    </div>
  );
}

export function SectionCards({ sections = [] }) {
  if (!sections.length) return null;

  return (
    <div className="row g-3">
      {sections.map((section) => (
        <div className="col-md-6" key={section.title}>
          <article className="card inner-content-card h-100">
            <div className="card-body">
              <h2 className="card-title">{section.title}</h2>
              <p>{section.text}</p>
              {section.items?.length > 0 && (
                <ul className="inner-list mb-0">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        </div>
      ))}
    </div>
  );
}

export function ResourceTable({
  title,
  description,
  records = [],
  columns,
}) {
  const [query, setQuery] = useState("");
  const filteredRecords = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();
    if (!searchTerm) return records;

    return records.filter((record) =>
      Object.values(record).some((value) =>
        String(value).toLowerCase().includes(searchTerm),
      ),
    );
  }, [query, records]);

  return (
    <section className="card inner-table-panel">
      <div className="inner-table-heading">
        <div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <div className="inner-search">
          <FaSearch aria-hidden="true" />
          <label className="visually-hidden" htmlFor="resource-search">
            Search this list
          </label>
          <input
            id="resource-search"
            type="search"
            className="form-control"
            placeholder="Search this list"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-striped inner-data-table align-middle mb-0">
          <thead>
            <tr>
              <th scope="col">#</th>
              {columns.map(([key, label]) => (
                <th scope="col" key={key}>
                  {label}
                </th>
              ))}
              <th scope="col">Document</th>
            </tr>
          </thead>
          <tbody>
            {filteredRecords.map((record, index) => (
              <tr key={record.id || `${record.title}-${index}`}>
                <td>{index + 1}</td>
                {columns.map(([key]) => (
                  <td key={key}>{record[key] || "—"}</td>
                ))}
                <td>
                  {record.url ? (
                    <a
                      className="inner-inline-link"
                      href={record.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View / download <FaExternalLinkAlt aria-hidden="true" />
                    </a>
                  ) : (
                    "—"
                  )}
                </td>
              </tr>
            ))}
            {filteredRecords.length === 0 && (
              <tr>
                <td colSpan={columns.length + 2}>
                  {records.length === 0
                    ? "Verified documents are not available in this build."
                    : "No results match your search."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function DocumentTable({ page }) {
  return (
    <ResourceTable
      title="Documents and resources"
      description={`Browse available ${page.documentCategory?.toLowerCase() || "reference"} files.`}
      records={page.documents}
      columns={[
        ["title", "Document"],
        ["category", "Category"],
        ["updated", "Last updated"],
      ]}
    />
  );
}

export function TenderTable({ page }) {
  return (
    <ResourceTable
      title="Tender notices"
      description="Search published procurement notices and their supporting documents."
      records={page.tenders}
      columns={[
        ["number", "Tender number"],
        ["title", "Tender title"],
        ["published", "Publication date"],
        ["deadline", "Last date"],
      ]}
    />
  );
}

export function RecordCards({
  records = [],
  nameKey,
  detailKey,
}) {
  if (!records.length) return null;

  return (
    <div className="row g-3">
      {records.map((record) => (
        <div className="col-sm-6 col-lg-4" key={record.id || record[nameKey]}>
          <article className="card inner-content-card h-100">
            <div className="card-body">
              <h2 className="card-title">{record[nameKey]}</h2>
              {record[detailKey] && <p>{record[detailKey]}</p>}
              {record.date && (
                <p className="inner-record-meta">{record.date}</p>
              )}
            </div>
          </article>
        </div>
      ))}
    </div>
  );
}

export function LocationCards({ locations = [] }) {
  if (!locations.length) return null;

  return (
    <div className="row g-3">
      {locations.map((office) => (
        <div className="col-md-6" key={office.name}>
          <article className="card inner-content-card h-100">
            <div className="card-body">
              <FaMapMarkerAlt
                className="inner-card-icon"
                aria-hidden="true"
              />
              <h2 className="card-title">{office.name}</h2>
              <p>{office.address}</p>
              {office.mapUrl && (
                <a
                  className="inner-inline-link"
                  href={office.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  View map <FaExternalLinkAlt aria-hidden="true" />
                </a>
              )}
            </div>
          </article>
        </div>
      ))}
    </div>
  );
}

export function FaqAccordion({ title, faqs = [] }) {
  const accordionId = `faq-${slugifyPageTitle(title)}`;

  return (
    <div className="accordion inner-faq-list" id={accordionId}>
      {faqs.map((faq, index) => {
        const itemId = `${accordionId}-${index}`;
        return (
          <div className="accordion-item" key={faq.question}>
            <h2 className="accordion-header">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target={`#${itemId}`}
                aria-expanded="false"
                aria-controls={itemId}
              >
                {faq.question}
              </button>
            </h2>
            <div
              id={itemId}
              className="accordion-collapse collapse"
              data-bs-parent={`#${accordionId}`}
            >
              <div className="accordion-body">{faq.answer}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function PhotoGallery({ images = [] }) {
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    if (!selectedImage) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setSelectedImage(null);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [selectedImage]);

  return (
    <>
      <div className="row g-3 inner-gallery">
        {images.map((image, index) => (
          <div className="col-6 col-md-4" key={image}>
            <button
              className="inner-gallery-item"
              type="button"
              onClick={() => setSelectedImage(image)}
              aria-label={`Preview gallery image ${index + 1}`}
            >
              <img src={`/images/${image}`} alt={`Board gallery ${index + 1}`} />
              <span>Image {String(index + 1).padStart(2, "0")}</span>
            </button>
          </div>
        ))}
      </div>
      {selectedImage && (
        <div
          className="inner-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image preview"
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedImage(null);
          }}
        >
          <button
            className="inner-lightbox-close"
            type="button"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image preview"
          >
            <FaTimes aria-hidden="true" />
          </button>
          <img src={`/images/${selectedImage}`} alt="Selected Board gallery" />
        </div>
      )}
    </>
  );
}

export function WorkspaceCard() {
  return (
    <aside className="card inner-workspace-note">
      <div className="card-body">
        <span>Secure staff access</span>
        <p>
          Use only the Board&apos;s verified official workspace address. Never
          share your password or one-time verification code.
        </p>
        <FaArrowRight aria-hidden="true" />
      </div>
    </aside>
  );
}

export function ServiceButton({ link }) {
  if (!link) return null;

  return (
    <a
      className="btn inner-primary-button"
      href={link.href}
      target="_blank"
      rel="noreferrer"
    >
      {link.label} <FaExternalLinkAlt aria-hidden="true" />
    </a>
  );
}
