import { useState, useEffect, useCallback } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Alert,
  Spinner,
} from "react-bootstrap";
import WriteEditor from "./writeEditor";
import PreviewPane from "./PreviewPane";
import AIImproverOverlay from "./ImproveOverlay";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import useAxios from "../../../api/axiosClient";
import DashboardLayout from "../DashboardLayout";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:3000";

export default function RecommendationLayout({ isDashboardMode = false }) {
  const api = useAxios();
  const { token } = useParams();
  const navigate = useNavigate();
  const {
    isAuthenticated,
    isLoading: authLoading,
    loginWithRedirect,
    user,
    getAccessTokenSilently,
  } = useAuth0();
  // We keep letter in state for business logic, but editor won't be controlled by it
  const [invitationData, setInvitationData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isImproving, setIsImproving] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [requiresAuth, setRequiresAuth] = useState(false);
  const [hasProfile, setHasProfile] = useState(false);
  const [checkingProfile, setCheckingProfile] = useState(false);
  
  const [letter, setLetter] = useState("");
  const handleLetterChange = (value) => {
    setLetter(value);
    console.log(value);
  };

  // Fetch invitation context
  useEffect(() => {
    const fetchInvitationContext = async () => {
      try {
        const response = await api.get(
          `${API_URL}/api/recommendations/context/${token}`
        );
        if (response.data.success) {
          setInvitationData(response.data.data);
        } else {
          setError(response.data.message || "Failed to load invitation");
        }
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load invitation details"
        );
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchInvitationContext();
    }
  }, [token]);

  // Check authentication and profile status
  useEffect(() => {
    if (!authLoading) {
      if (isAuthenticated) {
        if (isDashboardMode) {
          // In dashboard mode, user is already authenticated and has profile
          setHasProfile(true);
          setRequiresAuth(false);
        } else {
          checkUserProfile();
        }
      } else {
        if (isDashboardMode) {
          // Shouldn't happen in dashboard mode, but redirect to login
          navigate(`/invite/${token}`);
        } else {
          // User is not authenticated, show auth required
          setRequiresAuth(true);
        }
      }
    }
  }, [isAuthenticated, authLoading, user, isDashboardMode]);

  const handleAIImprove = async () => {
    setIsImproving(true);

    try {
      const response = await api.post(`${API_URL}/api/ai/improve-message`, {
        message: letter,
      });

      if (response.data.success && response.data.improvedText) {
        setLetter(response.data.improvedText);
      }
    } catch (err) {
      console.error("AI improvement failed:", err);
      setError("Failed to improve text with AI. Please try again.");
    } finally {
      setIsImproving(false);
    }
  };

  const onPreview = () => {
    setShowPreview(true);
    setConsent(false);
  };

  const onBackToEdit = () => {
    setShowPreview(false);
  };

  const onSubmit = async (submissionData) => {
    if (!isAuthenticated || !hasProfile) {
      setRequiresAuth(true);
      return;
    }

    try {
      const response = await api.post(`${API_URL}/api/recommendations/submit`, {
        token,
        content: submissionData.content,
        recommenderPosition: submissionData.recommenderPosition,
        recommendationType: submissionData.recommendationType,
        signatureType: submissionData.signatureType,
        signatureData: submissionData.signatureData,
        consent: submissionData.consent,
      });

      if (response.data.success) {
        setSubmitted(true);
        // Clear any stored return URL since we're already here
        sessionStorage.removeItem("returnTo");

        // Redirect to dashboard after successful submission
        setTimeout(() => {
          navigate("/dashboard");
        }, 2000);
      } else {
        setError(response.data.message || "Failed to submit recommendation");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to submit recommendation"
      );
    }
  };

  const handleLogin = () => {
    // Store the current invitation URL for after profile creation
    sessionStorage.setItem("returnTo", `/dashboard/invite/${token}`);

    loginWithRedirect({
      appState: {
        returnTo: `/dashboard/invite/${token}`,
      },
    });
  };

  const checkUserProfile = async () => {
    if (!isAuthenticated || !user) return;

    setCheckingProfile(true);

    try {
      const accessToken = await getAccessTokenSilently();
      const response = await api.get(`${API_URL}/api/profiles/me`, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      console.log("Profile check response:", response.data);

      // Check if profile exists - backend returns profile data directly
      if (response.data && (response.data.profile || response.data.type)) {
        setHasProfile(true);
        setRequiresAuth(false);
        console.log("Profile found, user can proceed");
      } else {
        console.log(
          "No profile data in response, redirecting to profile creation"
        );
        sessionStorage.setItem("returnTo", `/dashboard/invite/${token}`);
        navigate("/complete-profile");
      }
    } catch (err) {
      console.error("Profile check error:", err);

      // Only redirect to profile creation for 404 (profile not found)
      if (err.response?.status === 404) {
        console.log("Profile not found (404), redirecting to profile creation");
        sessionStorage.setItem("returnTo", `/dashboard/invite/${token}`);
        navigate("/complete-profile");
      } else {
        // For other errors (401, 500, etc.), assume profile exists to avoid blocking users
        console.log("Non-404 error, allowing user to proceed");
        setHasProfile(true);
        setRequiresAuth(false);
      }
    } finally {
      setCheckingProfile(false);
    }
  };

  const LoadingComponent = () => (
    <Container className="py-4">
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: "50vh" }}>
        <div className="text-center">
          <Spinner animation="border" variant="primary" />
          <p className="mt-3">Loading invitation details...</p>
        </div>
      </div>
    </Container>
  );

  if (loading || authLoading || checkingProfile) {
    return isDashboardMode ? (
      <DashboardLayout>
        <LoadingComponent />
      </DashboardLayout>
    ) : (
      <LoadingComponent />
    );
  }

  const ErrorComponent = () => (
    <Container className="py-4">
      <Alert variant="danger">{error}</Alert>
    </Container>
  );

  if (error) {
    return isDashboardMode ? (
      <DashboardLayout>
        <ErrorComponent />
      </DashboardLayout>
    ) : (
      <ErrorComponent />
    );
  }

  const AuthRequiredComponent = () => (
    <Container className="py-4">
      <Row className="justify-content-center">
        <Col md={6}>
          <Card className="text-center">
            <Card.Body className="p-5">
              <h3 className="mb-4">Authentication Required</h3>
              <p className="text-muted mb-4">
                To submit your recommendation, please sign in or create an
                account.
              </p>
              <Button variant="primary" size="lg" onClick={handleLogin}>
                Sign In / Create Account
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );

  if (requiresAuth && !isAuthenticated) {
    return isDashboardMode ? (
      <DashboardLayout>
        <AuthRequiredComponent />
      </DashboardLayout>
    ) : (
      <AuthRequiredComponent />
    );
  }

  const RecommendationContent = () => (
    <Container className="py-4">
      <Row className="justify-content-center">
        <Col md={10} lg={9}>
          <Card className="shadow-sm">
            <Card.Header>
              <Card.Title as="h1" className="h4 mb-0">
                Write Recommendation for {invitationData?.recipientName}
              </Card.Title>
              <div className="small text-muted mt-1">
                Requested by: {invitationData?.recommenderName} • Relationship:{" "}
                {invitationData?.relationship}
              </div>
              {invitationData?.personalMessage && (
                <div className="small text-muted mt-2">
                  Message: "{invitationData.personalMessage}"
                </div>
              )}
            </Card.Header>

            <Card.Body>
              {!showPreview && (
                <>
                  {submitted && (
                    <Alert variant="success" className="mb-3">
                      ✅ This recommendation has been submitted successfully!
                      Redirecting to dashboard...
                    </Alert>
                  )}

                  {error && (
                    <Alert
                      variant="danger"
                      className="mb-3"
                      dismissible
                      onClose={() => setError(null)}>
                      {error}
                    </Alert>
                  )}

                  <WriteEditor
                    value={letter}
                    onChange={handleLetterChange}
                    maxLength={2000}
                    disabled={submitted}
                  />

                  <div className="d-flex gap-2 mt-3">
                    <Button
                      variant="primary"
                      onClick={handleAIImprove}
                      disabled={
                        isImproving ||
                        submitted ||
                        (letter || "").trim().length === 0
                      }>
                      Improve with AI
                    </Button>
                    <Button
                      variant="secondary"
                      onClick={onPreview}
                      disabled={
                        submitted || (letter || "").trim().length === 0
                      }>
                      Preview
                    </Button>
                  </div>
                </>
              )}

              {showPreview && (
                <PreviewPane
                  content={letter}
                  candidateName={invitationData?.recipientName}
                  recommenderName={invitationData?.recommenderName}
                  onBack={onBackToEdit}
                  onSubmit={onSubmit}
                  consent={consent}
                  setConsent={setConsent}
                  submitted={submitted}
                />
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <AIImproverOverlay show={isImproving} />
    </Container>
  );

  return isDashboardMode ? (
    <DashboardLayout>
      <RecommendationContent />
    </DashboardLayout>
  ) : (
    <RecommendationContent />
  );
}
