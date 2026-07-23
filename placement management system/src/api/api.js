//Frontend ----> req ---> 5000 backend
//Frontend ---->localhost:5000/students/:id
//Frontend ---->baseURL/students/:id

import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000",
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;

//localhost:5000/students/:id
//api.get("/students/:id")

            // React
            //   |
            // api.js
            //   |
            // backend

        