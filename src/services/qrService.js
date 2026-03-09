import apiClient from "./api";

const qrApi = {
  async create(payload) {
    const { data } = await apiClient.post("/qrs", payload);
    return data;
  },
  async getMine() {
    const { data } = await apiClient.get("/qrs/my");
    return data;
  },
  async resolve(shortCode, payload = {}) {
    const { data } = await apiClient.post(`/qrs/resolve/${shortCode}`, payload);
    return data;
  },
};

export { qrApi };
