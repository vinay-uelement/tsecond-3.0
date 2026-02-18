"use client";

import { useState } from "react";
import Select from "react-select";
import PhoneInput from "react-phone-input-2";
import toast from "react-hot-toast";
import "react-phone-input-2/lib/style.css";
import { buildApiUrl, getInternalSecret } from "@/utils/runtimeEnv";
import useSafeGoogleReCaptcha from "@/utils/useSafeGoogleReCaptcha";

// Product options
const PRODUCT_OPTIONS = [
  // Edge AI
  { value: "AI Drive (U.2)", label: "AI Drive" },
  { value: "BRYCK AI CUBE", label: "BRYCK AI CUBE" },
  { value: "BRYCK AI Mini", label: "BRYCK AI Mini" },
  { value: "BRYCK AI Mini GPU", label: "BRYCK AI Mini GPU" },
  { value: "BRYCK AI", label: "BRYCK AI" },
  // Edge Storage
  { value: "BRYCK Block (U.2)", label: "BRYCK Block" },
  { value: "BRYCK CUBE", label: "BRYCK CUBE" },
  { value: "BRYCK Mini", label: "BRYCK Mini" },
  { value: "BRYCK", label: "BRYCK" },
  // Data Center
  { value: "AI Rack", label: "AI Rack" },
  { value: "BRONTO STOR", label: "BRONTO STOR" },
  { value: "T2-FX", label: "T2-FX" },
  { value: "T2-FXR", label: "T2-FXR" },
  { value: "T2-HX", label: "T2-HX" },
  // Data Movement
  { value: "DATA DART", label: "DATA DART" },
];

// Custom styles for react-select
const SELECT_STYLES = {
  control: (provided, state) => ({
    ...provided,
    backgroundColor: "rgba(255,255,255,0.1)",
    border: "none",
    boxShadow: state.isFocused ? "0 0 0 2px #ec4899" : "none",
    borderRadius: "0.375rem",
    padding: "6px",
  }),
  menu: (provided) => ({
    ...provided,
    backgroundColor: "#1f1f1f",
    borderRadius: "0.375rem",
    overflow: "hidden",
  }),
  option: (provided, state) => ({
    ...provided,
    backgroundColor: state.isFocused ? "rgba(236,72,153,0.2)" : "#1f1f1f",
    color: "white",
    cursor: "pointer",
  }),
  singleValue: (provided) => ({
    ...provided,
    color: "white",
  }),
  placeholder: (provided) => ({
    ...provided,
    color: "rgba(255,255,255,0.6)",
  }),
};

// Initial form state
const INITIAL_FORM_STATE = {
  name: "",
  company: "",
  email: "",
  phone: "",
  product: "",
  message: "",
};

// Form validation
const validateField = (name, value) => {
  switch (name) {
    case "name":
      if (!value.trim()) return "Name is required";
      if (value.length > 25) return "Name cannot exceed 25 characters";
      return "";

    case "company":
      if (!value.trim()) return "Company name is required";
      if (value.length > 50) return "Max 50 characters";
      return "";

    case "email":
      if (!value.trim()) return "Email is required";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
        return "Enter a valid email address";
      return "";

    case "phone":
      const digits = value.replace(/\D/g, "");
      if (!digits) return "Phone number is required";
      if (digits.length > 13)
        return "Phone can't be more than 13 digits with country code";
      return "";

    case "product":
      if (!value.trim()) return "Product name is required";
      return "";

    case "message":
      if (!value.trim()) return "Message is required";
      if (value.length > 200) return "Message cannot exceed 200 characters";
      return "";

    default:
      return "";
  }
};

export default function FooterForm() {
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { executeRecaptcha } = useSafeGoogleReCaptcha();

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Filter input for name and company fields
    if (name === "name" || name === "company") {
      const filtered = value.replace(/[^a-zA-Z\s'-]/g, "");
      setFormData((prev) => ({ ...prev, [name]: filtered }));

      if (isSubmitted) {
        const error = validateField(name, filtered);
        setErrors((prev) => ({ ...prev, [name]: error }));
      }
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));

      if (isSubmitted) {
        const error = validateField(name, value);
        setErrors((prev) => ({ ...prev, [name]: error }));
      }
    }
  };

  const handleProductChange = (selectedOption) => {
    setFormData({ ...formData, product: selectedOption?.value || "" });

    if (isSubmitted) {
      const error = validateField("product", selectedOption?.value || "");
      setErrors((prev) => ({ ...prev, product: error }));
    }
  };

  const handlePhoneChange = (phone) => {
    const formatted = phone.startsWith("+") ? phone : `+${phone}`;
    setFormData({ ...formData, phone: formatted });

    if (isSubmitted) {
      const error = validateField("phone", formatted);
      setErrors((prev) => ({ ...prev, phone: error }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      const error = validateField(key, formData[key]);
      if (error) newErrors[key] = error;
    });
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitted(true);

    const newErrors = validateForm();
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      toast.error("Please fill all required fields correctly.");
      return;
    }

    const loadingToast = toast.loading("Submitting...");

    try {
      if (!executeRecaptcha) {
        toast.error("reCAPTCHA not loaded. Please try again.", {
          id: loadingToast,
        });
        setIsSubmitted(false);
        return;
      }

      const token = await executeRecaptcha("submit");

      // Map frontend keys to backend API keys
      const apiFieldMap = {
        name: "full_name",
        company: "company_name",
        email: "email",
        phone: "phone",
        product: "product_name",
        message: "message",
      };

      const payload = {};
      Object.keys(formData).forEach((key) => {
        const apiKey = apiFieldMap[key] || key;
        payload[apiKey] = formData[key];
      });

      payload["g-recaptcha-response"] = token;

      const headers = {
        "Content-Type": "application/json",
      };

      const internalSecret = getInternalSecret();
      if (internalSecret) {
        headers["X-Internal-Secret"] = internalSecret;
      }

      const res = await fetch(buildApiUrl("/api/contact"), {
        method: "POST",
        headers,
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errorMessage = await res.text();
        toast.error(errorMessage || "Submission failed. Please try again.", {
          id: loadingToast,
        });
        setIsSubmitted(false);
        return;
      }

      toast.success("Form submitted successfully!", { id: loadingToast });
      setFormData(INITIAL_FORM_STATE);
      setErrors({});
      setIsSubmitted(false);
    } catch (err) {
      console.error("Error:", err);
      toast.error("Something went wrong. Please try again later.", {
        id: loadingToast,
      });
      setIsSubmitted(false);
    }
  };

  return (
    <div className="max-w-[550px] md:min-w-[450px] flex justify-center items-start relative mx-auto mt-8">
      <div className="w-full">
        <h1 className="absolute -top-8 sm:-top-10 left-1/2 transform -translate-x-1/2 text-4xl sm:text-6xl tracking-wide text-white/70 select-none z-0 whitespace-nowrap font-mont-bold">
          CONTACT US
        </h1>

        <div className="bg-gray-700/20 backdrop-blur-[6px] border border-white/20 shadow-xl rounded-[10px] p-6 sm:p-8 z-10">
          <h3 className="fl2 text-white! text-center mb-6">
            Stay Ahead at the Edge
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name */}
            <div>
              <label className="block text-sm lg:text-base font-medium mb-1">
                Name
              </label>
              <input
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                className={`w-full rounded-md bg-white/10 text-white placeholder-gray-400 px-3 py-2 lg:py-3 outline-none focus:ring-2 ${
                  errors.name ? "focus:ring-red-500" : "focus:ring-pink-500"
                }`}
                placeholder="Enter Name"
              />
              {isSubmitted && errors.name && (
                <p className="text-red-400 text-sm mt-1">{errors.name}</p>
              )}
            </div>

            {/* Company & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm lg:text-base font-medium mb-1">
                  Company Name
                </label>
                <input
                  name="company"
                  type="text"
                  value={formData.company}
                  onChange={handleChange}
                  className={`w-full rounded-md bg-white/10 text-white placeholder-gray-400 px-3 py-2 lg:py-3 outline-none focus:ring-2 ${
                    errors.company
                      ? "focus:ring-red-500"
                      : "focus:ring-pink-500"
                  }`}
                  placeholder="Company Name"
                />
                {isSubmitted && errors.company && (
                  <p className="text-red-400 text-sm mt-1">{errors.company}</p>
                )}
              </div>

              <div>
                <label className="block text-sm lg:text-base font-medium mb-1">
                  Email Address
                </label>
                <input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full rounded-md bg-white/10 text-white placeholder-gray-400 px-3 py-2 lg:py-3 outline-none focus:ring-2 ${
                    errors.email ? "focus:ring-red-500" : "focus:ring-pink-500"
                  }`}
                  placeholder="Enter Email"
                />
                {isSubmitted && errors.email && (
                  <p className="text-red-400 text-sm mt-1">{errors.email}</p>
                )}
              </div>
            </div>

            {/* Phone & Product */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm lg:text-base font-medium mb-1">
                  Phone Number
                </label>
                <div className="relative z-30">
                  <PhoneInput
                    country={(
                      localStorage.getItem("selectedCountry") || "IN"
                    ).toLowerCase()}
                    value={formData.phone}
                    onChange={handlePhoneChange}
                    inputStyle={{
                      width: "100%",
                      backgroundColor: "rgba(255,255,255,0.1)",
                      color: "white",
                      border: "0px solid rgba(255,255,255,0.15)",
                      borderRadius: "0.5rem",
                      paddingLeft: "3.2rem",
                      height: "2.9rem",
                      fontSize: "0.95rem",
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
                      backgroundColor: "#111",
                      color: "#fff",
                      borderRadius: "0.5rem",
                      border: "1px solid rgba(255,255,255,0.2)",
                    }}
                    containerStyle={{
                      width: "100%",
                      position: "relative",
                    }}
                  />
                </div>
                {isSubmitted && errors.phone && (
                  <p className="text-red-400 text-sm mt-1">{errors.phone}</p>
                )}
              </div>

              <div>
                <label className="block text-sm lg:text-base font-medium mb-1">
                  Product of Interest
                </label>
                <Select
                  options={PRODUCT_OPTIONS}
                  value={
                    PRODUCT_OPTIONS.find(
                      (opt) => opt.value === formData.product,
                    ) || null
                  }
                  onChange={handleProductChange}
                  styles={SELECT_STYLES}
                  placeholder="Select"
                  classNamePrefix="react-select"
                />
                {isSubmitted && errors.product && (
                  <p className="text-red-400 text-sm mt-1">{errors.product}</p>
                )}
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm lg:text-base 3xl:text-lg font-medium mb-1">
                Message
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                className={`w-full h-24 3xl:h-[125px] rounded-md bg-white/10 text-white placeholder-gray-400 px-3 py-2 lg:py-3 3xl:py-4 outline-none focus:ring-2 ${
                  errors.message ? "focus:ring-red-500" : "focus:ring-pink-500"
                } text-sm lg:text-base 3xl:text-lg`}
                placeholder="Additional details"
              />
              {isSubmitted && errors.message && (
                <p className="text-red-400 text-sm mt-1">{errors.message}</p>
              )}
            </div>

            {/* Submit Button */}
            <div className="flex flex-col items-center gap-3 pt-4">
              <button
                type="submit"
                className="gradient-bg-btn"
                disabled={isSubmitted}
              >
                Submit Now
              </button>

              <p className="text-gray-400 fl4 text-center px-4 mt-2 md:mt-4">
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
    </div>
  );
}
