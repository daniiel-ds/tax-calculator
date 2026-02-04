import axios from "axios";

export const apiClient = axios.create({
  baseURL: "http://localhost:5001/tax-calculator",
  headers: {
    "Content-Type": "application/json",
  },
});
