import { useState } from "react";
import { FaComments, FaTimes, FaPaperPlane } from "react-icons/fa";
import { useTheme } from "../../context/ThemeContext";
import { translate as t } from "../../translations";

const translations = {
  en: {
    open: "Query Now",
    title: "Submit Your Query",
    organization: "Madhya Pradesh Housing Board",
    intro: "Please fill in the details below. Our team will assist you.",
    name: "Full Name",
    namePlaceholder: "Enter your full name",
    mobile: "Mobile Number",
    mobilePlaceholder: "Enter 10 digit mobile number",
    email: "Email Address",
    emailPlaceholder: "Enter your email",
    category: "Problem Category",
    categoryPlaceholder: "Select a category",
    commercial: "Commercial",
    apartment: "Apartment",
    residential: "Residential",
    other: "Other",
    otherProblem: "Please describe your problem",
    otherPlaceholder: "Enter the type of problem",
    query: "Your Enquiry",
    queryPlaceholder: "Write your enquiry here...",
    submit: "Submit Query",
    confirmation: "Thank you! Your query has been received.",
  },
  hi: {
    open: "अभी पूछें",
    title: "अपनी पूछताछ भेजें",
    organization: "मध्य प्रदेश हाउसिंग बोर्ड",
    intro: "कृपया नीचे विवरण भरें। हमारी टीम आपकी सहायता करेगी।",
    name: "पूरा नाम",
    namePlaceholder: "अपना पूरा नाम दर्ज करें",
    mobile: "मोबाइल नंबर",
    mobilePlaceholder: "10 अंकों का मोबाइल नंबर दर्ज करें",
    email: "ईमेल पता",
    emailPlaceholder: "अपना ईमेल दर्ज करें",
    category: "समस्या की श्रेणी",
    categoryPlaceholder: "श्रेणी चुनें",
    commercial: "वाणिज्यिक",
    apartment: "अपार्टमेंट",
    residential: "आवासीय",
    other: "अन्य",
    otherProblem: "कृपया अपनी समस्या बताएं",
    otherPlaceholder: "समस्या का प्रकार दर्ज करें",
    query: "आपकी पूछताछ",
    queryPlaceholder: "अपनी पूछताछ यहां लिखें...",
    submit: "पूछताछ भेजें",
    confirmation: "धन्यवाद! आपकी पूछताछ प्राप्त हो गई है।",
  },
};

export default function EnquireNow() {
  const { language } = useTheme();
  const text = translations[language];
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    category: "",
    otherProblem: "",
    query: "",
  });

  const handleChange = (e) => {
    const updatedFormData = {
      ...formData,
      [e.target.name]: e.target.value,
    };

    if (e.target.name === "category" && e.target.value !== "Other") {
      updatedFormData.otherProblem = "";
    }

    setFormData(updatedFormData);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Query Submitted:", formData);

    alert(text.confirmation);

    setFormData({
      name: "",
      mobile: "",
      email: "",
      category: "",
      otherProblem: "",
      query: "",
    });
  };

  return (
    <>
      {/* Floating Query Button */}
      <button
        type="button"
        className="btn text-white shadow-lg rounded-pill d-flex align-items-center gap-2"
        data-bs-toggle="modal"
        data-bs-target="#queryModal"
        style={{
          position: "fixed",
          right: "20px",
          bottom: "25px",
          zIndex: 1050,
          backgroundColor: "var(--primary-color)",
          padding: "12px 20px",
          fontWeight: "600",
        }}
      >
        <FaComments size={19} />
        {text.open}
      </button>

      {/* Query Modal */}
      <div
        className="modal fade"
        id="queryModal"
        tabIndex="-1"
        aria-labelledby="queryModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
          <div
            className="modal-content border-0 shadow enquire-modal"
            style={{
              backgroundColor: "var(--surface-color)",
              color: "var(--text-color)",
            }}
          >

            {/* Modal Header */}
            <div
              className="modal-header text-white"
              style={{
                backgroundColor: "var(--primary-color)",
              }}
            >
              <div>
                <h5 className="modal-title text-white fw-bold" id="queryModalLabel">
                  {text.title}
                </h5>

                <small className="text-white-50">
                  {text.organization}
                </small>
              </div>

              <button
                type="button"
                className="btn text-white"
                data-bs-dismiss="modal"
                aria-label={t("Close", language)}
              >
                <FaTimes />
              </button>
            </div>

            {/* Modal Body */}
            <div className="modal-body p-4">

              <p className="small mb-4" style={{ color: "var(--text-color)" }}>
                {text.intro}
              </p>

              <form onSubmit={handleSubmit}>

                {/* Name */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    {text.name} <span className="text-danger">*</span>
                  </label>

                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    placeholder={text.namePlaceholder}
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Mobile */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    {text.mobile} <span className="text-danger">*</span>
                  </label>

                  <input
                    type="tel"
                    name="mobile"
                    className="form-control"
                    placeholder={text.mobilePlaceholder}
                    pattern="[0-9]{10}"
                    maxLength="10"
                    value={formData.mobile}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Email */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    {text.email}
                  </label>

                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder={text.emailPlaceholder}
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                {/* Problem category */}
                <div className="mb-3">
                  <label htmlFor="enquiry-category" className="form-label fw-semibold">
                    {text.category} <span className="text-danger">*</span>
                  </label>
                  <select
                    id="enquiry-category"
                    name="category"
                    className="form-select"
                    value={formData.category}
                    onChange={handleChange}
                    required
                  >
                    <option value="">{text.categoryPlaceholder}</option>
                    <option value="Commercial">{text.commercial}</option>
                    <option value="Apartment">{text.apartment}</option>
                    <option value="Residential">{text.residential}</option>
                    <option value="Other">{text.other}</option>
                  </select>
                </div>

                {formData.category === "Other" && (
                  <div className="mb-3">
                    <label htmlFor="other-problem" className="form-label fw-semibold">
                      {text.otherProblem} <span className="text-danger">*</span>
                    </label>
                    <input
                      id="other-problem"
                      type="text"
                      name="otherProblem"
                      className="form-control"
                      placeholder={text.otherPlaceholder}
                      value={formData.otherProblem}
                      onChange={handleChange}
                      required
                    />
                  </div>
                )}

                {/* Query */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    {text.query} <span className="text-danger">*</span>
                  </label>

                  <textarea
                    name="query"
                    className="form-control"
                    rows="4"
                    placeholder={text.queryPlaceholder}
                    value={formData.query}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="btn text-white w-100 fw-semibold"
                  style={{
                    backgroundColor: "var(--primary-color)",
                  }}
                >
                  {text.submit} <FaPaperPlane className="ms-2" />
                </button>

              </form>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}