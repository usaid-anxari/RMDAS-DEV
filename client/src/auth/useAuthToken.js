import { useAuth0 } from '@auth0/auth0-react';
import { AUTH0_AUDIENCE, AUTH_SCOPE } from '../utils/constants';

/** Always returns a token with correct audience/scope. */
export default function useAuthToken() {
  const { getAccessTokenSilently, isAuthenticated } = useAuth0();

  const getToken = async () => {
    console.log('isAuthenticated:', isAuthenticated);
    if (!isAuthenticated) {
      console.log('User not authenticated, returning null');
      return null;
    }
    try {
      console.log('Attempting to get token with audience:', AUTH0_AUDIENCE);
      const token = await getAccessTokenSilently({
        authorizationParams: { 
          audience: AUTH0_AUDIENCE, 
          scope: AUTH_SCOPE
        },
        cacheMode: 'off'
      });
      console.log('Token retrieved successfully:', token ? 'Yes' : 'No');
      return token;
    } catch (e) {
      console.error('Failed to get access token', e);
      return null;
    }
  };

  return { getToken };
}
