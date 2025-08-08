import axios from "axios";
import {BASE_URL} from "../constants.js"

// const axiosInstance = axios.create();

// axiosInstance.defaults.baseURL = 'http://localhost:3000/api/v1' || BASE_URL;
// axiosInstance.defaults.withCredentials = true;

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  withCredentials: true, // ✅ ensure cookies (like accessToken) are sent
});

export default axiosInstance;
