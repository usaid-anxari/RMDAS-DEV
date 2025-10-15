import useAxios from "./axiosClient";

/** Profile facade for Milestone 1 */
export function useProfileApi() {
  const api = useAxios();

  const getMe = async () => {
    const { data } = await api.get("/api/profile/me");
    return data; // { type, profile }
  };

  const completeOnboarding = async ({ accountType, profileData }) => {
    const { data } = await api.post("/api/profile/complete-onboarding", {
      accountType,
      profileData,
    });
    return data; // { type, profile }
  };

  const getPublicUser = async (slug) => {
    const { data } = await api.get(`/api/${encodeURIComponent(slug)}`);
    return data;
  };

  const getPublicCompany = async (slug) => {
    const { data } = await api.get(`/api/company/${encodeURIComponent(slug)}`);
    return data;
  };

  return { getMe, completeOnboarding, getPublicUser, getPublicCompany };
}
