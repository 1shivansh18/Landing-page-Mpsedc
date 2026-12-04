import { FaBullhorn, FaArrowRight } from "react-icons/fa";
import { useTheme } from "../../context/ThemeContext";
import { translate as t } from "../../translations";

const notifications = [
  {
    id: 1,
    title: "Important announcement regarding housing projects.",
    date: "17 Nov 2026",
    isNew: true,
  },
  {
    id: 2,
    title: "Latest updates and notices from MP Housing Board.",
    date: "15 Nov 2026",
    isNew: true,
  },
  {
    id: 3,
    title: "Information regarding ongoing housing schemes.",
    date: "12 Nov 2026",
    isNew: false,
  },
];

const NotificationBar = () => {
  const { language } = useTheme();
  const latestNotification = notifications[0];

  return (
    <section className="border-bottom py-3">
      <div className="container">
        <div className="row align-items-center g-3">

          <div className="col-lg-auto">
            <div className="d-flex align-items-center gap-2">
              <span className="bg-primary text-white rounded px-3 py-2 fw-semibold">
                <FaBullhorn className="me-2" />
                {t("Latest Updates", language)}
              </span>
            </div>
          </div>


          <div className="col">
            <div className="d-flex align-items-center flex-wrap gap-2">

              {latestNotification.isNew && (
                <span className="badge bg-danger">
                  {t("NEW", language)}
                </span>
              )}

              <span className="text-dark fw-medium">
                {t(latestNotification.title, language)}
              </span>

              <small className="text-secondary">
                ({latestNotification.date})
              </small>

            </div>
          </div>


          <div className="col-lg-auto">
            <a
              href="#notifications"
              className="text-primary fw-semibold text-decoration-none"
            >
              {t("View All", language)} <FaArrowRight className="ms-1" />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default NotificationBar;