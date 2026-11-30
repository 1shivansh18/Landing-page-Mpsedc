import React, { useMemo, useState } from "react";
import {
  FaSearch,
  FaMapMarkerAlt,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

import projects from "../../data/projects";
import { useTheme } from "../../context/ThemeContext";
import { translate as t } from "../../translations";

const OurProjects = () => {
  const { language } = useTheme();
  const [search, setSearch] = useState("");
  const [district, setDistrict] = useState("");
  const [status, setStatus] = useState("");
  const [category, setCategory] = useState("");
  const [currentSlide, setCurrentSlide] = useState(0);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const normalizedSearch = search.toLowerCase();
      const matchesSearch =
        project.name.toLowerCase().includes(normalizedSearch) ||
        t(project.name, language).toLowerCase().includes(normalizedSearch);

      const matchesDistrict =
        !district || project.district === district;

      const matchesStatus =
        !status || project.status === status;

      const matchesCategory =
        !category || project.category === category;

      return (
        matchesSearch &&
        matchesDistrict &&
        matchesStatus &&
        matchesCategory
      );
    });
  }, [search, district, status, category, language]);

  const projectGroups = [];

  for (let i = 0; i < filteredProjects.length; i += 3) {
    projectGroups.push(filteredProjects.slice(i, i + 3));
  }

  const handleFilterChange = (setter, value) => {
    setter(value);
    setCurrentSlide(0);
  };

  const clearFilters = () => {
    setSearch("");
    setDistrict("");
    setStatus("");
    setCategory("");
    setCurrentSlide(0);
  };


  const previousSlide = () => {
    setCurrentSlide((prev) =>
      prev > 0 ? prev - 1 : projectGroups.length - 1
    );
  };

  
  const nextSlide = () => {
    setCurrentSlide((prev) =>
      prev < projectGroups.length - 1 ? prev + 1 : 0
    );
  };

  return (
    <section
      id="projects"
      className="py-3"
      style={{ backgroundColor: "var(--background-color)" }}
    >
      <div className="container">

        <div className="mb-3">
          <h3
            className="fw-bold mb-1"
            style={{ color: "var(--heading-color)" }}
          >
            {t("Our Projects", language)}
          </h3>

          <p
            className="small mb-0"
            style={{ color: "var(--text-color)" }}
          >
            {t("Explore housing projects across Madhya Pradesh.", language)}
          </p>
        </div>

        <div className="bg-white rounded-2 shadow-sm p-3 mb-3">

          <div className="row g-2 align-items-end">

            <div className="col-lg-3 col-md-6">
              <label className="form-label small fw-semibold mb-1">
                {t("Search Project", language)}
              </label>

              <div className="input-group input-group-sm">
                <span className="input-group-text bg-white">
                  <FaSearch />
                </span>

                <input
                  type="text"
                  className="form-control"
                  placeholder={t("Search project...", language)}
                  value={search}
                  onChange={(e) =>
                    handleFilterChange(setSearch, e.target.value)
                  }
                />
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <label className="form-label small fw-semibold mb-1">
                {t("Select District", language)}
              </label>

              <select
                className="form-select form-select-sm"
                value={district}
                onChange={(e) =>
                  handleFilterChange(setDistrict, e.target.value)
                }
              >
                <option value="">{t("All Districts", language)}</option>

                {[...new Set(projects.map((p) => p.district))]
                  .filter(Boolean)
                  .sort()
                  .map((item) => (
                    <option key={item} value={item}>
                      {t(item, language)}
                    </option>
                  ))}
              </select>
            </div>

            <div className="col-lg-3 col-md-6">
              <label className="form-label small fw-semibold mb-1">
                {t("Select Status", language)}
              </label>

              <select
                className="form-select form-select-sm"
                value={status}
                onChange={(e) =>
                  handleFilterChange(setStatus, e.target.value)
                }
              >
                <option value="">{t("All Status", language)}</option>
                <option value="Ongoing">{t("Ongoing", language)}</option>
                <option value="Completed">{t("Completed", language)}</option>
                <option value="Upcoming">{t("Upcoming", language)}</option>
              </select>
            </div>

            <div className="col-lg-3 col-md-6">
              <label className="form-label small fw-semibold mb-1">
                {t("Project Category", language)}
              </label>

              <select
                className="form-select form-select-sm"
                value={category}
                onChange={(e) =>
                  handleFilterChange(setCategory, e.target.value)
                }
              >
                <option value="">{t("All Categories", language)}</option>
                <option value="Deposit Work">{t("Deposit Work", language)}</option>
                <option value="Redensification">{t("Redensification", language)}</option>
                <option value="Others">{t("Others", language)}</option>
              </select>
            </div>

          </div>

          <div className="text-end mt-2">
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary"
              onClick={clearFilters}
            >
              {t("Clear Filters", language)}
            </button>
          </div>

        </div>

        <div className="d-flex justify-content-between align-items-center mb-2">

          <span
            className="small"
            style={{ color: "var(--text-color)" }}
          >
            {t("Showing {count} projects", language, { count: filteredProjects.length })}
          </span>

          <div className="d-flex gap-2">

            <button
              type="button"
              className="btn btn-sm btn-outline-primary"
              onClick={previousSlide}
              disabled={projectGroups.length <= 1}
              aria-label={t("Previous projects", language)}
            >
              <FaChevronLeft />
            </button>

            <button
              type="button"
              className="btn btn-sm btn-outline-primary"
              onClick={nextSlide}
              disabled={projectGroups.length <= 1}
              aria-label={t("Next projects", language)}
            >
              <FaChevronRight />
            </button>

          </div>
        </div>

        {filteredProjects.length > 0 ? (

          <div className="row g-3">

            {projectGroups[currentSlide]?.map((project) => (

              <div className="col-lg-4 col-md-6" key={project.id}>

                <div className="card h-100 border-0 shadow-sm rounded-2 overflow-hidden">

                  {/* Large Project Image */}
                  <img
                    src={project.image}
                    alt={project.name}
                    className="card-img-top"
                    style={{
                      height: "230px",
                      width: "100%",
                      objectFit: "cover",
                    }}
                  />

                  <div className="card-body p-3">

                    <h6
                      className="fw-bold mb-2"
                      style={{ color: "var(--heading-color)" }}
                    >
                      {t(project.name, language)}
                    </h6>

                    <p
                      className="small mb-0"
                      style={{ color: "var(--text-color)" }}
                    >
                      <FaMapMarkerAlt className="me-2" />
                      {t(project.district, language)}
                    </p>

                  </div>

                </div>

              </div>

            ))}

          </div>

        ) : (

          <div className="bg-white rounded-2 p-4 text-center">
            <h6 className="mb-1">{t("No Projects Found", language)}</h6>

            <p className="small text-secondary mb-0">
              {t("Try changing your search or filter options.", language)}
            </p>
          </div>

        )}

      </div>
    </section>
  );
};

export default OurProjects;