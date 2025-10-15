import React, { useState, useEffect } from "react";
import RecommendasLogo from "../../../assets/images/RecommendasLogo.png";
import { useAuth0 } from "@auth0/auth0-react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setProfile } from "../../../store/authSlice";
import useAxios from "../../../api/axiosClient";
import { useToastActions } from "../../../hooks/useToastActions";

const CompanyRegistration = () => {
  const { user, isAuthenticated } = useAuth0();
  const dispatch = useDispatch();
  const { isProfileComplete } = useSelector((state) => state.auth);
  const api = useAxios();
  const navigate = useNavigate();
  const { signupSuccess, profileError, formValidationError } = useToastActions();

  // Redirect if profile already complete
  useEffect(() => {
    if (isProfileComplete) {
      // Check if there's a return URL (for invitation flow)
      const returnTo = sessionStorage.getItem('returnTo');
      if (returnTo) {
        sessionStorage.removeItem('returnTo');
        navigate(returnTo);
      } else {
        navigate("/dashboard");
      }
    }
  }, [isProfileComplete, navigate]);
  const [formData, setFormData] = useState({
    companyName: "",
    email: "", // set this with auth0 authentication
    phone: "",
    address: "",
    website: "",
    slug: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Auto-generate slug based on companyName
    const generateSlug = () => {
      const slug = formData.companyName.toLowerCase().replace(/\s+/g, "-");
      setFormData((prevData) => ({ ...prevData, slug }));
    };

    if (formData.companyName) {
      generateSlug();
    }
  }, [formData.companyName]);

  useEffect(() => {
    if (isAuthenticated && user) {
      // Pre-fill email from Auth0 user data
      setFormData((prevData) => ({ ...prevData, email: user.email }));
    } else {
      navigate("/");
    }
  }, [isAuthenticated, user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const validate = () => {
    let validationErrors = {};
    if (!formData.companyName)
      validationErrors.companyName = "Company name is required";
    if (!formData.slug) validationErrors.slug = "Company slug is required";
    else if (formData.slug.length < 3)
      validationErrors.slug = "Slug must be at least 3 characters";
    if (!formData.phone) validationErrors.phone = "Phone number is required";
    if (!formData.address) validationErrors.address = "Address is required";
    
    if (Object.keys(validationErrors).length > 0) {
      formValidationError();
    }
    
    return validationErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      // Prepare the payload according to backend DTO structure
      const payload = {
        accountType: "company", // Since this is CompanyRegistration
        profileData: {
          companyName: formData.companyName,
          phone: formData.phone,
          address: formData.address,
          website: formData.website,
          slug: formData.slug,
        },
      };

      console.log("Submitting company payload:", payload);

      // Call the backend API
      const response = await api.post(
        "/api/profile/complete-onboarding",
        payload
      );

      console.log("Company registration successful:", response.data);

      // Store profile data in Redux
      dispatch(setProfile({
        profile: response.data.profile,
        type: response.data.type
      }));

      signupSuccess();
      
      // Check if there's a return URL (for invitation flow)
      const returnTo = sessionStorage.getItem('returnTo');
      if (returnTo) {
        setTimeout(() => {
          sessionStorage.removeItem('returnTo');
          navigate(returnTo);
        }, 1500);
      } else {
        // Navigate to dashboard
        setTimeout(() => navigate("/dashboard"), 1500);
      }
    } catch (error) {
      console.error("Company registration failed:", error);

      // Handle specific error cases
      if (error.response?.status === 409) {
        profileError();
        setErrors({
          general: "Company profile already exists. Please contact support.",
        });
      } else if (error.response?.data?.message) {
        profileError();
        setErrors({ general: error.response.data.message });
      } else {
        profileError();
        setErrors({
          general: "Company registration failed. Please try again.",
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container my-3">
      <img src={RecommendasLogo} alt="Logo" width="auto" height="50" />
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow-lg p-4">
            <h3 className="text-center mb-2">Company Registration</h3>
            <p className="text-center" style={{ fontSize: "14px" }}>
              Join Recommendas – Build Your Business Presence and Receive
              Trusted Recommendations!
            </p>
            {errors.general && (
              <div className="alert alert-danger" role="alert">
                {errors.general}
              </div>
            )}
            <form onSubmit={handleSubmit}>
              {/* Company Name and Contact Person in one row */}
              <div className="row mb-3">
                <div className="col-md-6">
                  <label htmlFor="companyName" className="form-label">
                    Company Name
                  </label>
                  <input
                    type="text"
                    id="companyName"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    className="form-control"
                  />
                  {errors.companyName && (
                    <div className="text-danger">{errors.companyName}</div>
                  )}
                </div>
                <div className="col-md-6">
                  <label htmlFor="email" className="form-label">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-control"
                    disabled
                  />
                  {errors.email && (
                    <div className="text-danger">{errors.email}</div>
                  )}
                </div>
              </div>

              {/* Phone and Website in one row */}
              <div className="row mb-3">
                <div className="col-md-6">
                  <label htmlFor="phone" className="form-label">
                    Business Phone
                  </label>
                  <input
                    type="text"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="form-control"
                  />
                  {errors.phone && (
                    <div className="text-danger">{errors.phone}</div>
                  )}
                </div>
                <div className="col-md-6">
                  <label htmlFor="website" className="form-label">
                    Website (optional)
                  </label>
                  <input
                    type="url"
                    id="website"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="https://example.com"
                  />
                </div>
              </div>

              <div className="row mb-3">
                {/* Slug field */}
                <div className="col-md-6">
                  <label htmlFor="slug" className="form-label">
                    Slug
                  </label>
                  <input
                    type="text"
                    id="slug"
                    name="slug"
                    value={formData.slug}
                    onChange={handleChange}
                    className="form-control"
                  />
                  {errors.slug && (
                    <div className="text-danger">{errors.slug}</div>
                  )}
                  <small className="form-text text-muted">
                    Your company profile will be at{" "}
                    <strong>recommendas.com/company/{formData.slug}</strong>.
                  </small>
                </div>
                {/* Address field */}
                <div className="col-md-6">
                  <label htmlFor="address" className="form-label">
                    Business Address
                  </label>
                  <textarea
                    style={{ resize: "none" }}
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    className="form-control"
                    rows="3"
                  />
                  {errors.address && (
                    <div className="text-danger">{errors.address}</div>
                  )}
                </div>
              </div>

              <div className="d-grid mt-4 mb-2">
                <button
                  type="submit"
                  className={`btn btn-primary ${
                    isSubmitting ? "disabled" : ""
                  }`}
                  disabled={isSubmitting}>
                  {isSubmitting ? "Submitting..." : "Register Company"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <p style={{ textAlign: "center", marginTop: "10px" }}>
        © 2025 Recommendas Power by ThinKASA
      </p>
    </div>
  );
};

export default CompanyRegistration;
