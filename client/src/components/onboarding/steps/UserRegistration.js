import React, { useState, useEffect } from "react";
import RecommendasLogo from "../../../assets/images/RecommendasLogo.png";
import { useAuth0 } from "@auth0/auth0-react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setProfile } from "../../../store/authSlice";
import useAxios from "../../../api/axiosClient";
import { useToastActions } from "../../../hooks/useToastActions";

const UserRegistration = () => {
  const { user, isAuthenticated } = useAuth0();
  const dispatch = useDispatch();
  const { isProfileComplete } = useSelector((state) => state.auth);
  const api = useAxios();
  const navigate = useNavigate();
  const { signupSuccess, profileError, formValidationError, withToast } = useToastActions();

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
    firstName: "",
    lastName: "",
    companyName: "",
    jobTitle: "",
    email: "", // We'll get this from Auth0
    phone: "",
    slug: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Auto-generate slug based on firstName and lastName
    const generateSlug = () => {
      const slug = `${formData.firstName}-${formData.lastName}`
        .toLowerCase()
        .replace(/\s+/g, "-");
      setFormData((prevData) => ({ ...prevData, slug }));
    };

    if (formData.firstName && formData.lastName) {
      generateSlug();
    }
  }, [formData.firstName, formData.lastName]);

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
    if (!formData.firstName)
      validationErrors.firstName = "First name is required";
    if (!formData.lastName) validationErrors.lastName = "Last name is required";
    if (!formData.companyName)
      validationErrors.companyName = "Company name is required";
    if (!formData.slug) validationErrors.slug = "Username (slug) is required";
    else if (formData.slug.length < 3)
      validationErrors.slug = "Slug must be at least 3 characters";
    if (!formData.phone) validationErrors.phone = "Phone number is required";
    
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
        accountType: "user", // Since this is UserRegistration
        profileData: {
          firstName: formData.firstName,
          lastName: formData.lastName,
          companyName: formData.companyName,
          jobTitle: formData.jobTitle,
          phone: formData.phone,
          slug: formData.slug,
        },
      };

      console.log("Submitting payload:", payload);

      // Call the backend API
      const response = await api.post(
        "/api/profile/complete-onboarding",
        payload
      );

      console.log("Registration successful:", response.data);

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
      console.error("Registration failed:", error);

      // Handle specific error cases
      if (error.response?.status === 409) {
        profileError();
        setErrors({
          general: "Profile already exists. Please contact support.",
        });
      } else if (error.response?.data?.message) {
        profileError();
        setErrors({ general: error.response.data.message });
      } else {
        profileError();
        setErrors({ general: "Registration failed. Please try again." });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container my-3">
      <img src={RecommendasLogo} alt="Logo" width="auto" height="50" />
      <h1>User Registration !!!!</h1>
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-lg p-4">
            <h3 className="text-center mb-2">User Registration</h3>
            <p className="text-center" style={{ fontSize: "12px" }}>
              Create Your Recommendas Profile and Start Getting the
              Recommendations You Deserve!
            </p>
            {errors.general && (
              <div className="alert alert-danger" role="alert">
                {errors.general}
              </div>
            )}
            <form onSubmit={handleSubmit}>
              {/* First Name and Last Name in one row */}
              <div className="row mb-3">
                <div className="col-md-6">
                  <label htmlFor="firstName" className="form-label">
                    First Name
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="form-control"
                  />
                  {errors.firstName && (
                    <div className="text-danger">{errors.firstName}</div>
                  )}
                </div>
                <div className="col-md-6">
                  <label htmlFor="lastName" className="form-label">
                    Last Name
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="form-control"
                  />
                  {errors.lastName && (
                    <div className="text-danger">{errors.lastName}</div>
                  )}
                </div>
              </div>

              {/* Email (Auto-populated from Auth0)  & phone No*/}
              <div className="row mb-3">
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
                {/* Phone Number */}
                <div className="col-md-6">
                  <label htmlFor="phone" className="form-label">
                    Phone Number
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
              </div>

              {/* Company Name and Job Title */}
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
                  <label htmlFor="jobTitle" className="form-label">
                    Job Title (optional)
                  </label>
                  <input
                    type="text"
                    id="jobTitle"
                    name="jobTitle"
                    value={formData.jobTitle}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>
              </div>

              {/* Slug (Username) Field */}
              <div className="mb-3">
                <label htmlFor="slug" className="form-label">
                  Username (Slug)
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
                  Your profile will be at{" "}
                  <strong>recommendas.com/{formData.slug}</strong>.
                </small>
              </div>

              <div className="d-grid mt-2">
                <button
                  type="submit"
                  className={`btn btn-primary ${
                    isSubmitting ? "disabled" : ""
                  }`}
                  disabled={isSubmitting}>
                  {isSubmitting ? "Submitting..." : "Register"}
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

export default UserRegistration;
