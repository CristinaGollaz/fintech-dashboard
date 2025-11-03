import axios from "axios";

// Base Axios instance
const api = axios.create({
  baseURL: "https://budgeting-api-b2e3d9gmepe2emej.canadacentral-01.azurewebsites.net/api", // replace with your backend URL
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
