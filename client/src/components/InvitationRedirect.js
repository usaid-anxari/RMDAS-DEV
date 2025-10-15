import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth0 } from '@auth0/auth0-react';
import { Container, Spinner } from 'react-bootstrap';

const InvitationRedirect = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, isLoading } = useAuth0();

  useEffect(() => {
    if (!isLoading) {
      if (isAuthenticated) {
        // User is logged in, redirect to dashboard invitation
        navigate(`/dashboard/invite/${token}`, { replace: true });
      } else {
        // User not logged in, redirect to dashboard invitation (will trigger auth)
        navigate(`/dashboard/invite/${token}`, { replace: true });
      }
    }
  }, [isAuthenticated, isLoading, token, navigate]);

  // Show loading spinner while redirecting
  return (
    <Container className="py-4">
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: "50vh" }}>
        <div className="text-center">
          <Spinner animation="border" variant="primary" />
          <p className="mt-3">Redirecting to invitation...</p>
        </div>
      </div>
    </Container>
  );
};

export default InvitationRedirect;