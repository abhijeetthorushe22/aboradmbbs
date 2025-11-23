import React, { useState, useEffect } from "react";
import api from "../services/api";

const ApplicationForm = ({ onClose, selectedUniversity }) => {
  const [formData, setFormData] = useState({
    personalInfo: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      dateOfBirth: "",
      nationality: "",
      gender: "",
      passportNumber: "",
      address: {
        street: "",
        city: "",
        country: "",
        postalCode: "",
      },
    },
    academicInfo: {
      highestEducation: "",
      currentInstitution: "",
      gpa: "",
      languageProficiency: {
        english: { test: "", score: "" },
        russian: { test: "", score: "" },
      },
    },
    applicationDetails: {
      university: selectedUniversity?._id || "",
      program: "",
      intake: "",
      year: new Date().getFullYear() + 1,
      scholarship: false,
      motivation: "",
    },
  });

  const [universities, setUniversities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    fetchUniversities();
  }, []);

  const fetchUniversities = async () => {
    try {
      const response = await api.universities.getAll({ limit: 100 });
      setUniversities(response.data);
    } catch (error) {
      console.error("Error fetching universities:", error);
    }
  };

  const handleInputChange = (section, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

  const handleNestedInputChange = (section, subsection, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [subsection]: {
          ...prev[section][subsection],
          [field]: value,
        },
      },
    }));
  };

  const validateStep = (stepNumber) => {
    const newErrors = {};

    if (stepNumber === 1) {
      if (!formData.personalInfo.firstName)
        newErrors.firstName = "First name is required";
      if (!formData.personalInfo.lastName)
        newErrors.lastName = "Last name is required";
      if (!formData.personalInfo.email) newErrors.email = "Email is required";
      if (!formData.personalInfo.phone) newErrors.phone = "Phone is required";
      if (!formData.personalInfo.dateOfBirth)
        newErrors.dateOfBirth = "Date of birth is required";
      if (!formData.personalInfo.nationality)
        newErrors.nationality = "Nationality is required";
    }

    if (stepNumber === 2) {
      if (!formData.academicInfo.highestEducation)
        newErrors.highestEducation = "Education level is required";
    }

    if (stepNumber === 3) {
      if (!formData.applicationDetails.university)
        newErrors.university = "University selection is required";
      if (!formData.applicationDetails.program)
        newErrors.program = "Program selection is required";
      if (!formData.applicationDetails.motivation)
        newErrors.motivation = "Motivation letter is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep(step + 1);
    }
  };

  const handlePrevious = () => {
    setStep(step - 1);
  };

  const handleSubmit = async () => {
    if (!validateStep(3)) return;

    setLoading(true);
    try {
      await api.applications.submit(formData);
      alert("Application submitted successfully!");
      onClose();
    } catch (error) {
      alert("Error submitting application: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const renderStep1 = () => (
    <div className="form-step">
      <h3>Personal Information</h3>
      <div className="form-grid">
        <div className="form-group">
          <label>First Name *</label>
          <input
            type="text"
            value={formData.personalInfo.firstName}
            onChange={(e) =>
              handleInputChange("personalInfo", "firstName", e.target.value)
            }
            className={errors.firstName ? "error" : ""}
          />
          {errors.firstName && (
            <span className="error-text">{errors.firstName}</span>
          )}
        </div>

        <div className="form-group">
          <label>Last Name *</label>
          <input
            type="text"
            value={formData.personalInfo.lastName}
            onChange={(e) =>
              handleInputChange("personalInfo", "lastName", e.target.value)
            }
            className={errors.lastName ? "error" : ""}
          />
          {errors.lastName && (
            <span className="error-text">{errors.lastName}</span>
          )}
        </div>

        <div className="form-group">
          <label>Email *</label>
          <input
            type="email"
            value={formData.personalInfo.email}
            onChange={(e) =>
              handleInputChange("personalInfo", "email", e.target.value)
            }
            className={errors.email ? "error" : ""}
          />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label>Phone *</label>
          <input
            type="tel"
            value={formData.personalInfo.phone}
            onChange={(e) =>
              handleInputChange("personalInfo", "phone", e.target.value)
            }
            className={errors.phone ? "error" : ""}
          />
          {errors.phone && <span className="error-text">{errors.phone}</span>}
        </div>

        <div className="form-group">
          <label>Date of Birth *</label>
          <input
            type="date"
            value={formData.personalInfo.dateOfBirth}
            onChange={(e) =>
              handleInputChange("personalInfo", "dateOfBirth", e.target.value)
            }
            className={errors.dateOfBirth ? "error" : ""}
          />
          {errors.dateOfBirth && (
            <span className="error-text">{errors.dateOfBirth}</span>
          )}
        </div>

        <div className="form-group">
          <label>Nationality *</label>
          <input
            type="text"
            value={formData.personalInfo.nationality}
            onChange={(e) =>
              handleInputChange("personalInfo", "nationality", e.target.value)
            }
            className={errors.nationality ? "error" : ""}
          />
          {errors.nationality && (
            <span className="error-text">{errors.nationality}</span>
          )}
        </div>

        <div className="form-group">
          <label>Gender</label>
          <select
            value={formData.personalInfo.gender}
            onChange={(e) =>
              handleInputChange("personalInfo", "gender", e.target.value)
            }
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label>Passport Number</label>
          <input
            type="text"
            value={formData.personalInfo.passportNumber}
            onChange={(e) =>
              handleInputChange(
                "personalInfo",
                "passportNumber",
                e.target.value
              )
            }
          />
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="form-step">
      <h3>Academic Information</h3>
      <div className="form-group">
        <label>Highest Education Level *</label>
        <select
          value={formData.academicInfo.highestEducation}
          onChange={(e) =>
            handleInputChange(
              "academicInfo",
              "highestEducation",
              e.target.value
            )
          }
          className={errors.highestEducation ? "error" : ""}
        >
          <option value="">Select Education Level</option>
          <option value="High School">High School</option>
          <option value="Bachelor's Degree">Bachelor's Degree</option>
          <option value="Master's Degree">Master's Degree</option>
          <option value="PhD">PhD</option>
        </select>
        {errors.highestEducation && (
          <span className="error-text">{errors.highestEducation}</span>
        )}
      </div>

      <div className="form-group">
        <label>Current Institution</label>
        <input
          type="text"
          value={formData.academicInfo.currentInstitution}
          onChange={(e) =>
            handleInputChange(
              "academicInfo",
              "currentInstitution",
              e.target.value
            )
          }
        />
      </div>

      <div className="form-group">
        <label>GPA (if applicable)</label>
        <input
          type="number"
          step="0.01"
          min="0"
          max="4"
          value={formData.academicInfo.gpa}
          onChange={(e) =>
            handleInputChange("academicInfo", "gpa", e.target.value)
          }
        />
      </div>

      <h4>Language Proficiency</h4>
      <div className="form-grid">
        <div className="form-group">
          <label>English Test</label>
          <select
            value={formData.academicInfo.languageProficiency.english.test}
            onChange={(e) =>
              handleNestedInputChange(
                "academicInfo",
                "languageProficiency",
                "english",
                {
                  ...formData.academicInfo.languageProficiency.english,
                  test: e.target.value,
                }
              )
            }
          >
            <option value="">Select Test</option>
            <option value="IELTS">IELTS</option>
            <option value="TOEFL">TOEFL</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label>English Score</label>
          <input
            type="text"
            value={formData.academicInfo.languageProficiency.english.score}
            onChange={(e) =>
              handleNestedInputChange(
                "academicInfo",
                "languageProficiency",
                "english",
                {
                  ...formData.academicInfo.languageProficiency.english,
                  score: e.target.value,
                }
              )
            }
          />
        </div>

        <div className="form-group">
          <label>Russian Test</label>
          <select
            value={formData.academicInfo.languageProficiency.russian.test}
            onChange={(e) =>
              handleNestedInputChange(
                "academicInfo",
                "languageProficiency",
                "russian",
                {
                  ...formData.academicInfo.languageProficiency.russian,
                  test: e.target.value,
                }
              )
            }
          >
            <option value="">Select Test</option>
            <option value="TORFL">TORFL</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label>Russian Score</label>
          <input
            type="text"
            value={formData.academicInfo.languageProficiency.russian.score}
            onChange={(e) =>
              handleNestedInputChange(
                "academicInfo",
                "languageProficiency",
                "russian",
                {
                  ...formData.academicInfo.languageProficiency.russian,
                  score: e.target.value,
                }
              )
            }
          />
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="form-step">
      <h3>Application Details</h3>

      <div className="form-group">
        <label>University *</label>
        <select
          value={formData.applicationDetails.university}
          onChange={(e) =>
            handleInputChange(
              "applicationDetails",
              "university",
              e.target.value
            )
          }
          className={errors.university ? "error" : ""}
          disabled={selectedUniversity}
        >
          <option value="">Select University</option>
          {universities.map((uni) => (
            <option key={uni._id} value={uni._id}>
              {uni.name}
            </option>
          ))}
        </select>
        {errors.university && (
          <span className="error-text">{errors.university}</span>
        )}
      </div>

      <div className="form-group">
        <label>Program of Interest *</label>
        <input
          type="text"
          value={formData.applicationDetails.program}
          onChange={(e) =>
            handleInputChange("applicationDetails", "program", e.target.value)
          }
          className={errors.program ? "error" : ""}
          placeholder="e.g., Computer Science, Medicine, Engineering"
        />
        {errors.program && <span className="error-text">{errors.program}</span>}
      </div>

      <div className="form-grid">
        <div className="form-group">
          <label>Intake</label>
          <select
            value={formData.applicationDetails.intake}
            onChange={(e) =>
              handleInputChange("applicationDetails", "intake", e.target.value)
            }
          >
            <option value="">Select Intake</option>
            <option value="Fall">Fall</option>
            <option value="Spring">Spring</option>
          </select>
        </div>

        <div className="form-group">
          <label>Year</label>
          <input
            type="number"
            value={formData.applicationDetails.year}
            onChange={(e) =>
              handleInputChange(
                "applicationDetails",
                "year",
                parseInt(e.target.value)
              )
            }
            min={new Date().getFullYear()}
            max={new Date().getFullYear() + 3}
          />
        </div>
      </div>

      <div className="form-group">
        <label>
          <input
            type="checkbox"
            checked={formData.applicationDetails.scholarship}
            onChange={(e) =>
              handleInputChange(
                "applicationDetails",
                "scholarship",
                e.target.checked
              )
            }
          />
          Interested in scholarship opportunities
        </label>
      </div>

      <div className="form-group">
        <label>Motivation Letter *</label>
        <textarea
          value={formData.applicationDetails.motivation}
          onChange={(e) =>
            handleInputChange(
              "applicationDetails",
              "motivation",
              e.target.value
            )
          }
          className={errors.motivation ? "error" : ""}
          rows="6"
          placeholder="Tell us why you want to study in Russia and your career goals..."
        />
        {errors.motivation && (
          <span className="error-text">{errors.motivation}</span>
        )}
      </div>
    </div>
  );

  return (
    <div className="application-form-overlay">
      <div className="application-form">
        <div className="form-header">
          <h2>University Application Form</h2>
          <button className="close-btn" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="form-progress">
          <div className={`progress-step ${step >= 1 ? "active" : ""}`}>1</div>
          <div className={`progress-step ${step >= 2 ? "active" : ""}`}>2</div>
          <div className={`progress-step ${step >= 3 ? "active" : ""}`}>3</div>
        </div>

        <div className="form-content">
          {step === 1 && renderStep1()}
          {step === 2 && renderStep2()}
          {step === 3 && renderStep3()}
        </div>

        <div className="form-actions">
          {step > 1 && (
            <button className="btn btn-secondary" onClick={handlePrevious}>
              Previous
            </button>
          )}

          {step < 3 ? (
            <button className="btn btn-primary" onClick={handleNext}>
              Next
            </button>
          ) : (
            <button
              className="btn btn-primary"
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? "Submitting..." : "Submit Application"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ApplicationForm;

