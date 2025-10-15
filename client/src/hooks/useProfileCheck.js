import { useEffect } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { useDispatch } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import { setProfile } from "../store/authSlice";
import useAxios from "../api/axiosClient";

// Hook to redirect authenticated users from home page
export const useProfileCheck = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, isLoading } = useAuth0();
  const dispatch = useDispatch();
  const api = useAxios();

  useEffect(() => {
    const checkProfile = async () => {
      // Only run on home page after authentication
      if (!isAuthenticated || isLoading || location.pathname !== '/') {
        return;
      }

      try {
        // Check if user has a profile
        const response = await api.get("/api/profile/me");

        // Profile exists, store it and redirect
        dispatch(setProfile({
          profile: response.data.profile,
          type: response.data.type,
        }));
        
        // Check if there's a return URL (for invitation flow)
        const returnTo = sessionStorage.getItem('returnTo');
        if (returnTo) {
          sessionStorage.removeItem('returnTo');
          navigate(returnTo);
        } else {
          navigate("/dashboard");
        }
      } catch (error) {
        if (error.response?.status === 404) {
          // No profile found, redirect to onboarding
          navigate("/onboarding");
        }
      }
    };

    checkProfile();
  }, [isAuthenticated, isLoading, location.pathname]);
};