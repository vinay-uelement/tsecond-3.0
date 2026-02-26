"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "react-hot-toast";
import PhoneInput from "react-phone-input-2";
import Select from "react-select";
import { FaLocationDot, FaUser, FaBriefcase } from "react-icons/fa6";
import "react-phone-input-2/lib/style.css";
import Breadcrumb from "../global/Breadcrumb";
import { buildCareerApplicationUrl } from "@/services/publicCareersService";
import useSafeGoogleReCaptcha from "@/utils/useSafeGoogleReCaptcha";

// File upload constraints
const FILE_CONSTRAINTS = {
  maxSize: 10 * 1024 * 1024, // 10MB
  allowedTypes: [
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ],
};

// Form options
const FORM_OPTIONS = {
  heardAbout: [
    { value: "LinkedIn", label: "LinkedIn" },
    { value: "Company Website", label: "Company Website" },
    { value: "Employee Referral", label: "Employee Referral" },
    { value: "Job Portal", label: "Job Portal" },
    { value: "Other", label: "Other" },
  ],
  workPermit: [
    { value: "Yes", label: "Yes" },
    { value: "No", label: "No" },
  ],
};

// Glassmorphism styles
const GLASSMORPHISM_STYLES = {
  background: "rgba(255, 255, 255, 0.1)",
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
  boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
};

const getApiErrorMessage = (payload, fallback) => {
  if (!payload || typeof payload !== "object") return fallback;
  if (typeof payload.error === "string" && payload.error.trim())
    return payload.error;
  if (typeof payload.message === "string" && payload.message.trim())
    return payload.message;
  return fallback;
};

// Field validation function
const validateField = (name, value) => {
  let error = "";

  switch (name) {
    case "name":
      if (!value.trim()) error = "Name is required";
      else if (value.trim().length < 2)
        error = "Name must be at least 2 characters";
      break;
    case "email":
      if (!value.trim()) error = "Email is required";
      else if (
        !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(\.[a-zA-Z]{2,})?$/.test(
          value,
        )
      )
        error = "Please enter a valid email address";
      break;
    case "linkedinProfile":
      if (
        value &&
        !/^https?:\/\/(www\.)?linkedin\.com\/in\/[a-zA-Z0-9-]+$/.test(value)
      )
        error = "Please enter your LinkedIn Profile URL";
      break;
    case "phone":
      if (!value) error = "Phone number is required";
      else if (value.length < 10) error = "Invalid phone number";
      break;
    case "city":
    case "state":
    case "country":
      if (!value.trim())
        error = `${name.charAt(0).toUpperCase() + name.slice(1)} is required`;
      break;
    case "workPermit":
      if (!value.trim()) error = "Work permit status is required";
      break;
    case "cv":
      if (!value) error = "CV is required";
      else if (value.size > FILE_CONSTRAINTS.maxSize)
        error = "File size must be less than 10MB";
      else if (!FILE_CONSTRAINTS.allowedTypes.includes(value.type))
        error = "Only PDF or DOC files are allowed";
      break;
    default:
      break;
  }

  return error;
};

// Get Select styles based on theme
const getSelectStyles = (theme, isSubmitted, hasError) => ({
  control: (base, state) => ({
    ...base,
    backgroundColor: theme === "dark" ? "#232323" : "#EEEEEE",
    color: theme === "dark" ? "#fff" : "#232223",
    borderColor: state.isFocused
      ? "#a855f7"
      : theme === "dark"
        ? "#444"
        : "#d1d5db",
    boxShadow: state.isFocused ? "0 0 0 2px #a855f7" : "",
    borderRadius: "0.5rem",
    minHeight: "2.5rem",
    fontSize: "1rem",
  }),
  menuPortal: (base) => ({ ...base, zIndex: 9999 }),
  menu: (base) => ({
    ...base,
    zIndex: 9999,
    backgroundColor: theme === "dark" ? "#232323" : "#fff",
  }),
  option: (base, state) => ({
    ...base,
    backgroundColor: state.isFocused
      ? theme === "dark"
        ? "#333"
        : "#f3f4f6"
      : theme === "dark"
        ? "#232323"
        : "#fff",
    color: theme === "dark" ? "#fff" : "#000",
    cursor: "pointer",
  }),
  singleValue: (base) => ({
    ...base,
    color: theme === "dark" ? "#fff" : "#232223",
  }),
  placeholder: (base) => ({
    ...base,
    color: "#A3A3A3",
  }),
  input: (base) => ({
    ...base,
    color: theme === "dark" ? "#fff" : "#232223",
  }),
});

// Hero Section Component
const HeroSection = ({ breadObj }) => (
  <div
    className="w-full relative transition-colors section-block-breadcrumb container-padding !text-white"
    style={{
      backgroundColor: "#050816",
      backgroundImage: "url('/careers/dashboardnew.svg')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    }}
  >
    <div className="absolute md:top-10 top-3 left-1/2 -translate-x-1/2 z-20">
      <Breadcrumb breadObj={breadObj} />
    </div>

    <div className="absolute inset-0 bg-black/50" />

    <div
      className="relative text-center px-6 md:p-20 p-10 w-fit mx-auto rounded-[6px] border border-white/50"
      style={GLASSMORPHISM_STYLES}
    >
      <h1 className="fl2 !text-white">Your Next Career</h1>
      <h2 className="fl2-1 mb-6 !text-white">
        Where AI Meets Real-World Impact
      </h2>
      <p className="md:w-[60%] w-full mx-auto !text-gray-200 fl3">
        At Tsecond, you'll work at the intersection of cutting-edge technology &
        global mission-critical challenges.
      </p>
    </div>
  </div>
);

// Job Details Section Component
const JobDetailsSection = ({ jobData }) => (
  <div className="order-2 lg:order-1 bg-white rounded-[10px] p-8 shadow-global">
    <h1 className="fl1 mb-6 border-b pb-2 border-[#8a8a8a] inline-block">
      {jobData.title}
    </h1>

    {/* Job Info */}
    <div className="flex flex-wrap md:flex-col gap-4 mb-8">
      {/* Location */}
      <div className="flex items-start gap-2">
        <FaLocationDot className="w-5 h-5 text-gray-700" />
        <div className="ml-2 w-full flex gap-3 items-center">
          <div className="flex gap-1 items-center w-1/3 md:w-fit">
            <span className="fl3-1 md:min-w-[110px] min-w-[80px]">
              Location
            </span>
            <span className="mx-2">—</span>
          </div>
          <div className="w-2/3 md:w-auto ml-6 md:ml-0 fl3-1">
            {jobData.location}
          </div>
        </div>
      </div>

      {/* Reporting To */}
      {jobData.reporting && (
        <div className="flex items-start gap-2">
          <FaUser className="w-5 h-5 text-gray-700" />
          <div className="ml-2 w-full flex gap-3 items-center">
            <div className="flex gap-1 items-center md:w-auto">
              <span className="flex-shrink-0 fl3-1 md:min-w-[110px] min-w-[80px]">
                Reporting to
              </span>
              <span className="mx-2">—</span>
            </div>
            <div className="md:w-auto break-words ml-2 md:ml-0 fl3-1">
              {jobData.reporting}
            </div>
          </div>
        </div>
      )}

      {/* Job Type */}
      <div className="flex items-start gap-2">
        <FaBriefcase className="w-5 h-5 text-gray-700" />
        <div className="ml-2 w-full flex gap-3 items-center">
          <div className="flex gap-1 items-center md:w-auto">
            <span className="fl3-1 flex-shrink-0 md:min-w-[110px] min-w-[80px]">
              Job Type
            </span>
            <span className="mx-2">—</span>
          </div>
          <div className="md:w-auto break-words ml-2 md:ml-0 fl3-1">
            {jobData.jobType}
          </div>
        </div>
      </div>
    </div>

    {/* Role Overview */}
    <div className="mb-8">
      <h2 className="fl1 mb-4">Role Overview</h2>
      <p
        className="fl4 leading-relaxed"
        dangerouslySetInnerHTML={{ __html: jobData.summary }}
      />
    </div>

    {/* Key Responsibilities */}
    <div className="mb-8">
      <h2 className="fl1 mb-4">Key Responsibilities</h2>
      <ul className="space-y-3">
        {jobData.responsibilities.map((item, index) => {
          const hasNestedList = /<ul/i.test(item);
          return (
            <li
              key={index}
              className={`fl4 leading-relaxed opacity-90 ${
                hasNestedList ? "list-none pl-0" : "flex gap-3"
              }`}
            >
              {!hasNestedList && (
                <span className="text-[var(--foreground)] flex-shrink-0">
                  •
                </span>
              )}
              <span dangerouslySetInnerHTML={{ __html: item }} />
            </li>
          );
        })}
      </ul>
    </div>

    {/* Required Qualifications */}
    <div className="mb-8">
      <h2 className="fl1 mb-4">Required Qualifications</h2>
      <ul className="space-y-3">
        {jobData.requiredSkills.map((item, index) => (
          <li key={index} className="flex gap-3 fl4 leading-relaxed">
            <span className="text-[var(--foreground)] flex-shrink-0">•</span>
            <span
              className="opacity-90"
              dangerouslySetInnerHTML={{ __html: item }}
            />
          </li>
        ))}
      </ul>
    </div>

    {/* Preferred Qualifications */}
    {jobData?.preferredSkills && (
      <div className="mb-8">
        <h2 className="fl1 mb-4">Preferred Qualifications</h2>
        <ul className="space-y-3">
          {jobData.preferredSkills.map((item, index) => (
            <li key={index} className="flex gap-3 fl4 leading-relaxed">
              <span className="text-[var(--foreground)] flex-shrink-0">•</span>
              <span
                className="opacity-90"
                dangerouslySetInnerHTML={{ __html: item }}
              />
            </li>
          ))}
        </ul>
      </div>
    )}

    {/* Why Join Tsecond */}
    <div>
      <h2 className="fl1 mb-4">Why Join Tsecond?</h2>
      <ul className="space-y-3">
        {jobData.whyJoin.map((item, index) => (
          <li key={index} className="flex gap-3 fl4 leading-relaxed">
            <span className="text-[var(--foreground)] flex-shrink-0">•</span>
            <span
              className="opacity-90"
              dangerouslySetInnerHTML={{ __html: item }}
            />
          </li>
        ))}
      </ul>
    </div>
  </div>
);

// Application Form Component
const ApplicationForm = ({ jobData, theme }) => {
  const { executeRecaptcha } = useSafeGoogleReCaptcha();
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    workPermit: "",
    jobRole: jobData.title,
    city: "",
    state: "",
    country: "",
    linkedinProfile: "",
    heardAbout: "",
    message: "",
    cv: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    const textOnlyFields = ["name", "city", "state", "country"];

    if (textOnlyFields.includes(name)) {
      const filtered = value.replace(/[^a-zA-Z\s'-]/g, "");
      setFormData({ ...formData, [name]: filtered });
    } else {
      setFormData({ ...formData, [name]: value });
    }

    if (isSubmitted) {
      const error = validateField(name, value);
      setErrors({ ...errors, [name]: error });
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (file && file.size > FILE_CONSTRAINTS.maxSize) {
      toast.error(
        "File size must be less than 10MB. Please choose a smaller file.",
        { duration: 5000, position: "top-right" },
      );
      e.target.value = "";
      setFormData({ ...formData, cv: null });
      setErrors({ ...errors, cv: "File size must be less than 10MB" });
      return;
    }

    setFormData({ ...formData, cv: file });
    if (errors.cv) {
      setErrors({ ...errors, cv: "" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitted(true);

    const requiredFields = [
      "name",
      "email",
      "phone",
      "city",
      "state",
      "country",
      "jobRole",
      "cv",
      "workPermit",
    ];

    const newErrors = {};
    let hasError = false;

    requiredFields.forEach((field) => {
      const error = validateField(field, formData[field]);
      if (error) {
        newErrors[field] = error;
        hasError = true;
      }
    });

    setErrors(newErrors);

    if (hasError) {
      if (newErrors.email) {
        toast.error("Please enter a valid email address", {
          duration: 4000,
          position: "top-right",
        });
      } else if (newErrors.linkedinProfile) {
        toast.error("Please enter a valid LinkedIn Profile URL", {
          duration: 4000,
          position: "top-right",
        });
      } else if (newErrors.cv) {
        toast.error(newErrors.cv, {
          duration: 4000,
          position: "top-right",
        });
      } else {
        toast.error("Please fill all the required fields correctly.", {
          duration: 4000,
          position: "top-right",
        });
      }
      setIsSubmitted(false);
      return;
    }

    const loadingToast = toast.loading("Submitting your application...", {
      position: "top-right",
    });

    try {
      if (!executeRecaptcha) {
        toast.error("reCAPTCHA not loaded. Please try again.", {
          id: loadingToast,
        });
        setIsSubmitted(false);
        return;
      }

      await executeRecaptcha("submit");

      const currentLocation = [formData.city, formData.state, formData.country]
        .map((value) => (typeof value === "string" ? value.trim() : ""))
        .filter(Boolean)
        .join(", ");

      const submitPayload = {
        fullName: formData.name?.trim(),
        email: formData.email?.trim(),
        consentToDataProcessing: true,
      };

      if (formData.phone) submitPayload.phone = formData.phone;
      if (formData.message?.trim())
        submitPayload.coverLetter = formData.message.trim();
      if (formData.linkedinProfile?.trim()) {
        submitPayload.linkedinUrl = formData.linkedinProfile.trim();
      }
      if (currentLocation) submitPayload.currentLocation = currentLocation;
      // Mainstay public apply endpoint currently expects JSON; file binary is intentionally excluded.

      const response = await fetch(buildCareerApplicationUrl(jobData.id), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(submitPayload),
      });

      let responsePayload = null;
      let responseText = "";
      try {
        responseText = await response.text();
        responsePayload = responseText ? JSON.parse(responseText) : null;
      } catch (_) {
        responsePayload = null;
      }

      if (response.status !== 201) {
        const fallbackMessage =
          response.status === 400
            ? "Application submission failed. Please check your details and try again."
            : "Error submitting application. Please try again.";
        throw new Error(
          getApiErrorMessage(
            responsePayload,
            typeof responseText === "string" && responseText.trim()
              ? responseText.trim()
              : fallbackMessage,
          ),
        );
      }

      toast.success("Application submitted successfully!", {
        id: loadingToast,
        duration: 4000,
      });

      setFormData({
        name: "",
        phone: "",
        email: "",
        jobRole: jobData.title,
        city: "",
        workPermit: "",
        state: "",
        country: "",
        linkedinProfile: "",
        heardAbout: "",
        message: "",
        cv: null,
      });
      setErrors({});
    } catch (error) {
      console.error("Submission error:", error);
      toast.error(
        error?.message || "Error submitting application. Please try again.",
        {
          id: loadingToast,
        },
      );
    } finally {
      setIsSubmitted(false);
    }
  };

  return (
    <div className="order-2">
      <div className="bg-white backdrop-blur-[6px] shadow-global rounded-[10px] p-8 lg:sticky lg:top-24">
        <h3 className="fl1 text-left mb-6">Apply for this Opportunity</h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div>
            <label className="block career-lable mb-1.5 fl3-1">Name</label>
            <input
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              className={`form-input !bg-[#EEEEEE] !text-[#232223] ${
                isSubmitted && errors.name ? "ring-2 ring-red-500" : ""
              }`}
              placeholder="Name"
            />
            {isSubmitted && errors.name && (
              <p className="text-red-400 text-base mt-1">{errors.name}</p>
            )}
          </div>

          {/* Phone & Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block career-lable mb-1.5 fl3-1">Phone</label>
              <div className="relative z-30">
                <PhoneInput
                  country={(
                    localStorage.getItem("selectedCountry") || "IN"
                  ).toLowerCase()}
                  value={formData.phone}
                  onChange={(phone) => {
                    const formatted = phone.startsWith("+")
                      ? phone
                      : `+${phone}`;
                    setFormData({ ...formData, phone: formatted });
                    if (isSubmitted) {
                      const error = validateField("phone", formatted);
                      setErrors({ ...errors, phone: error });
                    }
                  }}
                  inputStyle={{
                    width: "100%",
                    background: theme === "dark" ? "#232323" : "#EEEEEE",
                    color: theme === "dark" ? "#fff" : "#232223",
                    border:
                      isSubmitted && errors.phone
                        ? "0px solid #ef4444"
                        : "0px solid #d1d5db",
                    borderRadius: "0.5rem",
                    paddingLeft: "3.2rem",
                    height: "2.55rem",
                    fontSize: "0.95rem",
                    transition: "border 0.3s, background 0.3s, color 0.3s",
                  }}
                  buttonStyle={{
                    backgroundColor: "transparent",
                    border: "none",
                    position: "absolute",
                    left: "0.6rem",
                    top: "50%",
                    transform: "translateY(-50%)",
                    padding: "0",
                  }}
                  dropdownStyle={{
                    backgroundColor: theme === "dark" ? "#232323" : "#fff",
                    color: theme === "dark" ? "#fff" : "#000",
                    borderRadius: "0.5rem",
                    border:
                      theme === "dark"
                        ? "1px solid rgba(255,255,255,0.2)"
                        : "1px solid rgba(0,0,0,0.1)",
                    zIndex: 9999,
                  }}
                  containerStyle={{
                    width: "100%",
                    position: "relative",
                  }}
                />
              </div>
              {isSubmitted && errors.phone && (
                <p className="text-red-400 text-base mt-1">{errors.phone}</p>
              )}
            </div>

            <div>
              <label className="block career-lable mb-1.5 fl3-1">Email</label>
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                className={`form-input !bg-[#EEEEEE] !text-[#232223] ${
                  isSubmitted && errors.email ? "ring-2 ring-red-500" : ""
                }`}
                placeholder="Email"
                onBlur={(e) => {
                  const error = validateField("email", e.target.value);
                  if (error) {
                    setErrors({ ...errors, email: error });
                  } else if (errors.email) {
                    const { email, ...rest } = errors;
                    setErrors(rest);
                  }
                }}
              />
              {isSubmitted && errors.email && (
                <p className="text-red-400 text-base mt-1">{errors.email}</p>
              )}
            </div>
          </div>

          {/* Job Role */}
          <div>
            <label className="block career-lable mb-1.5 fl3-1">Job Role</label>
            <input
              name="jobRole"
              type="text"
              value={formData.jobRole}
              onChange={handleChange}
              className="form-input !bg-[#EEEEEE] !text-[#232223]"
              placeholder="Job Role"
              readOnly
            />
          </div>

          {/* City & State */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block career-lable mb-1.5 fl3-1">City</label>
              <input
                name="city"
                type="text"
                value={formData.city}
                onChange={handleChange}
                className={`form-input !bg-[#EEEEEE] !text-[#232223] ${
                  isSubmitted && errors.city ? "ring-2 ring-red-500" : ""
                }`}
                placeholder="City"
              />
              {isSubmitted && errors.city && (
                <p className="text-red-400 text-base mt-1">{errors.city}</p>
              )}
            </div>

            <div>
              <label className="block career-lable mb-1.5 fl3-1">State</label>
              <input
                name="state"
                type="text"
                value={formData.state}
                onChange={handleChange}
                className={`form-input !bg-[#EEEEEE] !text-[#232223] ${
                  isSubmitted && errors.state ? "ring-2 ring-red-500" : ""
                }`}
                placeholder="State"
              />
              {isSubmitted && errors.state && (
                <p className="text-red-400 text-base mt-1">{errors.state}</p>
              )}
            </div>
          </div>

          {/* Country & LinkedIn */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block career-lable mb-1.5 fl3-1">Country</label>
              <input
                name="country"
                type="text"
                value={formData.country}
                onChange={handleChange}
                className={`form-input !bg-[#EEEEEE] !text-[#232223] ${
                  isSubmitted && errors.country ? "ring-2 ring-red-500" : ""
                }`}
                placeholder="Country"
              />
              {isSubmitted && errors.country && (
                <p className="text-red-400 text-base mt-1">{errors.country}</p>
              )}
            </div>

            <div>
              <label className="block career-lable mb-1.5 fl3-1">
                LinkedIn Profile URL
              </label>
              <input
                name="linkedinProfile"
                type="url"
                value={formData.linkedinProfile}
                onChange={handleChange}
                className="form-input !bg-[#EEEEEE] !text-[#232223]"
                placeholder="https://linkedin.com/in/username"
                onBlur={(e) => {
                  const error = validateField(
                    "linkedinProfile",
                    e.target.value,
                  );
                  if (error) {
                    setErrors({ ...errors, linkedinProfile: error });
                  } else if (errors.linkedinProfile) {
                    const { linkedinProfile, ...rest } = errors;
                    setErrors(rest);
                  }
                }}
              />
            </div>
          </div>

          {/* How did you hear about us */}
          <div>
            <label className="block career-lable mb-1.5 fl3-1">
              How did you hear about Tsecond?
            </label>
            <Select
              name="heardAbout"
              options={FORM_OPTIONS.heardAbout}
              value={FORM_OPTIONS.heardAbout.find(
                (opt) => opt.value === formData.heardAbout,
              )}
              onChange={(option) =>
                setFormData({
                  ...formData,
                  heardAbout: option ? option.value : "",
                })
              }
              isClearable
              classNamePrefix="react-select"
              placeholder="Select an option"
              menuPortalTarget={document.body}
              styles={getSelectStyles(theme, isSubmitted, errors.heardAbout)}
            />
          </div>

          {/* Work Permit */}
          <div>
            <label className="block career-lable mb-1.5 fl3-1">
              Do you have the legal right to work in the country for which you
              are applying?
            </label>
            <Select
              name="workPermit"
              options={FORM_OPTIONS.workPermit}
              value={FORM_OPTIONS.workPermit.find(
                (opt) => opt.value === formData.workPermit,
              )}
              onChange={(option) =>
                setFormData({
                  ...formData,
                  workPermit: option ? option.value : "",
                })
              }
              isClearable
              classNamePrefix="react-select"
              placeholder="Select an option"
              menuPortalTarget={document.body}
              styles={getSelectStyles(theme, isSubmitted, errors.workPermit)}
            />
            {isSubmitted && errors.workPermit && (
              <p className="text-red-400 text-base mt-1">{errors.workPermit}</p>
            )}
          </div>

          {/* Message */}
          <div>
            <label className="block career-lable mb-1.5 fl3-1">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={4}
              className="form-input resize-none !bg-[#EEEEEE] !text-[#232223]"
              placeholder="Tell us more about yourself..."
            />
          </div>

          {/* CV Upload */}
          <div className="flex md:flex-row flex-col items-center gap-3">
            <span className="career-lable fl3-1">Attach File:</span>
            <label
              htmlFor="cv-upload"
              className="bg-[#D9D9D9] !text-[#232223] px-4 py-1.5 border border-[#b7b7b7] text-gray-900 text-base cursor-pointer transition hover:bg-[#cfcfcf] rounded-[10px]"
            >
              Choose File
              <input
                id="cv-upload"
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
            <span className="career-lable">
              {formData.cv ? formData.cv.name : "No file Chosen*"}
            </span>
            {isSubmitted && errors.cv && (
              <p className="text-red-500 text-base">{errors.cv}</p>
            )}
          </div>

          {/* Submit Button */}
          <div className="flex flex-col items-center gap-3 pt-2 text-center md:mt-8 mt-6">
            <button type="submit" className="gradient-bg-btn">
              Submit Application
            </button>

            <p className="fl4 text-center px-4 mt-2 md:mt-4">
              This site is protected by reCAPTCHA and the Google{" "}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-pink-400 hover:text-pink-300 underline"
              >
                Privacy Policy
              </a>{" "}
              and{" "}
              <a
                href="https://policies.google.com/terms"
                target="_blank"
                rel="noopener noreferrer"
                className="text-pink-400 hover:text-pink-300 underline"
              >
                Terms of Service
              </a>{" "}
              apply.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

// Main CareerDetails Component
export default function CareerDetails({ jobData }) {
  const searchParams = useSearchParams();

  const fromPage = (parseInt(searchParams.get("page")) || 1) - 1;
  const [theme, setTheme] = useState("light");

  // Theme handling
  useEffect(() => {
    const updateTheme = () => {
      const currentTheme = localStorage.getItem("theme") || "light";
      setTheme(currentTheme);
    };

    updateTheme();
    window.addEventListener("themeChange", updateTheme);
    return () => window.removeEventListener("themeChange", updateTheme);
  }, []);

  if (!jobData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  const breadObj = {
    home: "/",
    Careers: "/careers",
    [jobData.title]: `/careers?id=${jobData.title}&page=${fromPage + 1}`,
  };

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <HeroSection breadObj={breadObj} />

      <div className="container-padding section-block-padding bg-[#EEE]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <JobDetailsSection jobData={jobData} />
          <ApplicationForm jobData={jobData} theme={theme} />
        </div>
      </div>
    </div>
  );
}
