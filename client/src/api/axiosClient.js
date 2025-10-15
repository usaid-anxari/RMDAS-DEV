import axios from "axios";
import { API_BASE } from "../utils/constants";
import { useAuth0 } from "@auth0/auth0-react";
import { useEffect, useState, useCallback } from "react";

/** Axios instance bound to current Auth0 session (factory hook). */
export default function useAxios() {
  const { isAuthenticated, getAccessTokenSilently } = useAuth0();
  const [token, setToken] = useState(null);

  // ✅ Memoized getToken to avoid recreating every render
  const getToken = useCallback(async () => {
    if (!isAuthenticated) return null;

    try {
      const accessToken = await getAccessTokenSilently({
        authorizationParams: {
          audience: "https://myapp.api",
          scope: "openid profile email",
        },
      });
      setToken(accessToken);
      return accessToken;
    } catch (error) {
      console.error("❌ Error getting token:", error);
      return null;
    }
  }, [isAuthenticated, getAccessTokenSilently]);

  useEffect(() => {
    if (isAuthenticated) getToken();
  }, [isAuthenticated, getToken]);

  const api = axios.create({
    baseURL: API_BASE,
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    timeout: 10000,
  });

  api.interceptors.request.use(async (config) => {
    let authToken = token;

    // If no token in state yet, fetch it on demand
    if (!authToken) {
      authToken = await getToken();
    }

    if (authToken) {
      config.headers.Authorization = `Bearer ${authToken}`;
      console.log("✅ Authorization header attached.");
    } else {
      console.warn("⚠️ No access token available for this request.");
    }

    return config;
  });

  api.interceptors.response.use(
    (res) => res,
    (err) => Promise.reject(err)
  );

  return api;
}
