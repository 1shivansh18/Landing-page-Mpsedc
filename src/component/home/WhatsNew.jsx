import React from "react";
import { FaExternalLinkAlt, FaFilePdf } from "react-icons/fa";

import notifications from "../../data/notifications";
import { useTheme } from "../../context/ThemeContext";
import { translate as t } from "../../translations";

const WhatsNew = () => {
  const { language } = useTheme();
  const cards = [
    {
      id: 1,
      title: "Running Scheme",
      type: "scheme",
      data: notifications.runningSchemes,
    },
    {
      id: 2,
      title: "Running Offer",
      type: "offer",
      data: notifications.runningOffers,
    },
    {
      id: 3,
      title: "Latest",
      type: "latest",
      data: notifications.latest,
    },
  ];

  return (
    <section
      id="whats-new"
      className="py-3"
      style={{ backgroundColor: "var(--background-color)" }}
    >
      <div className="container">

        <div className="text-center mb-4">

          <span
            className="badge bg-white shadow-sm px-3 py-2 mb-2"
            style={{
              color: "var(--primary-color)",
              fontSize: "0.9375rem",
              borderRadius: "var(--border-radius)",
            }}
          >
            {t("What's New", language)}
          </span>

          <h3
            className="fw-bold mb-2"
            style={{ color: "var(--heading-color)" }}
          >
            {t("MPHIDB Latest", language)}
          </h3>

          <div
            className="mx-auto rounded"
            style={{
              width: "100px",
              height: "4px",
              backgroundColor: "var(--secondary-color)",
            }}
          />

        </div>

        <div className="row g-3">

          {cards.map((card) => (

            <div className="col-lg-4 col-md-6" key={card.id}>

              <div
                className="card border-0 h-100 overflow-hidden"
                style={{
                  borderRadius: "var(--border-radius)",
                  backgroundColor: "var(--surface-color)",
                  boxShadow: "var(--card-shadow)",
                }}
              >
                <div
                  className="text-center text-white py-3"
                  style={{
                    backgroundColor: "var(--primary-color)",
                  }}
                >
                  <h5 className="fw-bold mb-1 text-white">
                    {t(card.title, language)}
                  </h5>

                  <div
                    className="mx-auto rounded"
                    style={{
                      width: "45px",
                      height: "2px",
                      backgroundColor: "var(--secondary-color)",
                    }}
                  />
                </div>

                {/* Card Content */}
                <div
                  className="card-body px-3 py-2"
                  style={{
                    height: "320px",
                    overflowY: "auto",
                  }}
                >

                  {card.data.map((item) => (

                    <div
                      key={item.id}
                      className="py-3 border-bottom"
                      style={{ borderColor: "var(--border-color)" }}
                    >

                      <p
                        className="mb-1"
                        style={{
                          color: "var(--heading-color)",
                          fontSize: "0.875rem",
                        }}
                      >
                        {t(item.title, language)}
                      </p>

                      {card.type !== "latest" ? (

                        <>
                          <small
                            className="d-block mb-1"
                            style={{ color: "var(--text-color)" }}
                          >
                            {t("Start: {startDate} | End: {endDate}", language, {
                              startDate: item.startDate,
                              endDate: item.endDate,
                            })}
                          </small>

                          <a
                            href={item.link}
                            className="text-decoration-none small fw-semibold"
                            style={{ color: "var(--secondary-color)" }}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {t("Go to Link", language)} <FaExternalLinkAlt size={11} />
                          </a>
                        </>

                      ) : (

                        <a
                          href={item.pdf}
                          className="text-decoration-none small fw-semibold"
                          style={{ color: "var(--secondary-color)" }}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {t("Get PDF", language)} <FaFilePdf size={13} />
                        </a>

                      )}

                    </div>

                  ))}

                </div>

                <div
                  className="text-center py-3"
                  style={{
                    backgroundColor: "var(--background-color)",
                    borderTop: "1px solid var(--border-color)",
                  }}
                >
                  <a
                    href="#"
                    className="btn btn-sm text-white px-4 fw-semibold"
                    style={{
                      backgroundColor: "var(--primary-color)",
                      borderRadius: "var(--border-radius)",
                    }}
                  >
                    {t("View More", language)}
                  </a>
                </div>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default WhatsNew;