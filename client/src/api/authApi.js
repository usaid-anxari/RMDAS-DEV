import useAxios from "./axiosClient";

/** GET /api/auth/me -> { user: { auth0Id, email, emailVerified } } */
export function useAuthApi() {
  const api = useAxios();

  const getAuthMe = async () => {
    const { data } = await api.get("/api/auth/me");
    return data;
  };

  return { getAuthMe };
}
