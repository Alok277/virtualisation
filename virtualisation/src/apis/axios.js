import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

api.interceptors.request.use(
  (config) => {
    const token = window.__AUTH_TOKEN__;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    console.log("Request:", config.method?.toUpperCase(), config.url);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// api.interceptors.response.use(
//   (response) => response,
//   async (error) => {
//     const originalRequest = error.config;
//     if (error.response?.status === 401 && !originalRequest._retry) {
//       originalRequest._retry = true;

//       try {
//         const response = await api.post(REFRESH);
//         console.log(response.data.token, "response.data.token");
//         window.__AUTH_TOKEN__ = response.data.token;

//         originalRequest.headers.Authorization = `Bearer ${response.data.token}`;

//         return api(originalRequest);
//       } catch (error) {
//         window.location.href = "/login";
//       }
//     }
//     return Promise.reject(error);
//   }
// );

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isRefreshCall = error.config?.url?.includes("/auth/refresh");

    if (error.response?.status === 401 && !isRefreshCall) {
      window.__AUTH_TOKEN__ = null;
      // window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);

export default api;
