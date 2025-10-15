import React, { useEffect, useState } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { Button, Row, Col, Spinner } from "react-bootstrap";

const AuthDetails = ({ onNext }) => {
  const { user, isAuthenticated, getAccessTokenSilently } = useAuth0();
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getToken = async () => {
      if (isAuthenticated) {
        try {
          setLoading(true);
          const accessToken = await getAccessTokenSilently({
            authorizationParams: {
              audience: "https://myapp.api",
              scope: "openid profile email",
            },
          });

          setToken(accessToken);
          console.log("🔑 Access Token Retrieved:", accessToken);

          // Optional: Decode to see payload
          const base64Url = accessToken.split(".")[1];
          const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
          const payload = JSON.parse(window.atob(base64));
          console.log("📦 Token Payload:", payload);
        } catch (error) {
          console.error("❌ Error getting token:", error);
        } finally {
          setLoading(false);
        }
      }
    };

    getToken();
  }, [isAuthenticated, getAccessTokenSilently]);

  if (!isAuthenticated) {
    return (
      <div className="text-center py-5">
        <h4 className="text-muted">Please sign in to continue</h4>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" variant="primary" />
        <p className="mt-3 text-muted">Loading your details...</p>
      </div>
    );
  }

  const getCleanName = (name) => {
    if (!name) return "User";
    if (name.includes("@")) {
      return name.split("@")[0];
    }
    return name;
  };

  const displayName = getCleanName(user.name);

  const handleContinue = () => {
    // Pass token to parent or make API call here
    console.log("✅ Continuing with token:", token);
    onNext(token); // Pass token to parent
  };

  return (
    <div className="container">
      <h3 className="fw-bold mb-4 text-center text-primary">
        Verify Your Details
      </h3>

      <Row className="align-items-center mb-5">
        <Col md={3} className="text-center mb-3 mb-md-0">
          <img
            src={user.picture}
            alt={displayName}
            className="rounded-circle border border-3 border-primary shadow-sm"
            style={{ width: "120px", height: "120px", objectFit: "cover" }}
          />
        </Col>
        <Col md={9}>
          <div className="mb-3">
            <label className="text-muted small">Full Name</label>
            <h5 className="fw-bold mb-0">{displayName}</h5>
          </div>
          <div className="mb-3">
            <label className="text-muted small">Email Address</label>
            <h5 className="fw-bold mb-0">{user.email}</h5>
          </div>
          {user.email_verified && (
            <span className="badge bg-success text-white">
              <i className="bi bi-check-circle me-1"></i>
              Email Verified
            </span>
          )}
        </Col>
      </Row>

      <div className="text-end">
        <Button
          variant="primary"
          onClick={handleContinue}
          className="px-4 py-2"
          disabled={!token}
          style={{ width: "150px" }}>
          Continue
        </Button>
      </div>
    </div>
  );
};

export default AuthDetails;
