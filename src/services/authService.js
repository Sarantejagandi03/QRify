import apiClient from "./api";

const authApi = {
  async register(payload) {
    const { data } = await apiClient.post("/auth/signup", payload);
    return data;
  },
  async login(payload) {
    const { data } = await apiClient.post("/auth/login", payload);
    return data;
  },
  async logout() {
    const { data } = await apiClient.post("/auth/logout");
    return data;
  },
  async forgotPassword(payload) {
    const { data } = await apiClient.post("/auth/forgot-password", payload);
    return data;
  },
  async resetPassword(token, payload) {
    const { data } = await apiClient.put(`/auth/reset-password/${token}`, payload);
    return data;
  },
  async getMe() {
    const { data } = await apiClient.get("/auth/me");
    return data;
  },
  async updateProfile(payload) {
    const { data } = await apiClient.put("/auth/profile", payload);
    return data;
  },
};

export { authApi };
