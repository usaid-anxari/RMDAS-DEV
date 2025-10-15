import React, { useEffect, useState } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { useNavigate } from "react-router-dom";
import { Spinner, Alert } from "react-bootstrap";

const VerifyEmail = () => {
  const { user, getAccessTokenSilently } = useAuth0();
  const [checking, setChecking] = useState(true);
  const navigate = useNavigate();

  // VerifyEmail.jsx - add this check at the top
  useEffect(() => {
    const checkInitialStatus = async () => {
      if (user?.email_verified) {
        // Already verified, skip this page and let profile check handle routing
        navigate("/");
        return;
      }
      setChecking(false);
    };

    checkInitialStatus();
  }, [user, navigate]);

  useEffect(() => {
    let interval;

    const checkVerification = async () => {
      try {
        const token = await getAccessTokenSilently({
          authorizationParams: {
            audience: "https://myapp.api",
            scope: "openid profile email",
          },
        });

        // Check with backend
        const API_BASE_URL = "http://localhost:3001"; // Fallback to localhost
        const response = await fetch(`${API_BASE_URL}/api/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await response.json();

        if (data.user.emailVerified) {
          // Email verified! Check for invitation flow
          clearInterval(interval);
          const returnTo = sessionStorage.getItem('returnTo');
          if (returnTo) {
            // Don't remove returnTo here, let profile check handle it
            navigate("/");
          } else {
            navigate("/");
          }
        }
      } catch (error) {
        console.error("Error checking verification:", error);
      }
    };

    // Check immediately
    checkVerification();

    // Then check every 5 seconds
    interval = setInterval(checkVerification, 5000);

    return () => clearInterval(interval);
  }, [getAccessTokenSilently, navigate]);

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6 text-center">
          <div className="mb-4">
            <i
              className="bi bi-envelope"
              style={{ fontSize: "4rem", color: "#0d6efd" }}></i>
          </div>

          <h2 className="mb-3">Verify Your Email</h2>

          <Alert variant="info">
            <p className="mb-2">We've sent a verification email to:</p>
            <h5 className="mb-0">{user?.email}</h5>
          </Alert>

          <div className="my-4">
            <p className="text-muted">
              Click the verification link in your email to continue.
            </p>
            <p className="text-muted small">
              Don't see it? Check your spam folder.
            </p>
          </div>

          <div className="d-flex align-items-center justify-content-center gap-2">
            <Spinner animation="border" size="sm" variant="primary" />
            <span className="text-muted">Waiting for verification...</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerifyEmail;
