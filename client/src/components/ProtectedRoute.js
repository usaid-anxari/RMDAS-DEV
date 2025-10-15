import React, { useEffect, useState } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setProfile } from '../store/authSlice';
import useAxios from '../api/axiosClient';
import { Spinner, Container } from 'react-bootstrap';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, isLoading, loginWithRedirect } = useAuth0();
  const [checking, setChecking] = useState(true);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const api = useAxios();

  useEffect(() => {
    const checkAuthAndProfile = async () => {
      if (isLoading) return;

      if (!isAuthenticated) {
        loginWithRedirect();
        return;
      }

      try {
        // Check if user has a profile
        const response = await api.get("/api/profile/me");
        
        // User has profile, store it in Redux
        dispatch(setProfile({
          profile: response.data.profile,
          type: response.data.type,
        }));
        
        setChecking(false);
      } catch (error) {
        if (error.response?.status === 404) {
          // No profile found, redirect to onboarding
          navigate("/onboarding");
        } else {
          console.error("Profile check failed:", error);
          setChecking(false);
        }
      }
    };

    checkAuthAndProfile();
  }, [isAuthenticated, isLoading]);

  if (isLoading || checking) {
    return (
      <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '50vh' }}>
        <div className="text-center">
          <Spinner animation="border" variant="primary" />
          <p className="mt-3">Loading...</p>
        </div>
      </Container>
    );
  }

  return children;
};

export default ProtectedRoute;