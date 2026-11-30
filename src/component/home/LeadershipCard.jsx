import { useTheme } from "../../context/ThemeContext";
import { translate as t } from "../../translations";

const LeadershipCard = ({ image, name, designation }) => {
  const { language } = useTheme();

  return (
    <div
      className="card border-0 shadow-sm text-center mx-auto h-100"
      style={{ maxWidth: "320px" }}
    >
      <img
        src={image}
        alt={name}
        className="card-img-top"
        style={{
          height: "280px",
          objectFit: "cover",
          objectPosition: "top",
        }}
      />
      <div
        className="card-body d-flex flex-column justify-content-start"
        style={{ minHeight: "145px" }}
      >
        <h5 className="fw-bold text-dark mb-3">
          {t(name, language)}
        </h5>

        <p className="text-secondary mb-0">
          {t(designation, language)}
        </p>
      </div>
    </div>
  );
};

export default LeadershipCard;