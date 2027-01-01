import axios from "axios";

const rawBase = import.meta.env.VITE_API_URL || "/api";
export const API_BASE_URL = rawBase.replace(/\/$/, "");

export const TOKEN_KEY = "portfolio_admin_token";

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error?.response?.data?.message ||
      error?.message ||
      "Something went wrong. Please try again.";
    return Promise.reject({
      ...error,
      friendlyMessage: message,
      status: error?.response?.status,
    });
  }
);

export async function uploadImageFile(file) {
  const formData = new FormData();
  formData.append("image", file);
  const { data } = await api.post("/upload/image", formData, {
    headers: { "Content-Type": "multipart/form-data" },
    timeout: 30000,
  });
  return data.data;
}

export default api;
