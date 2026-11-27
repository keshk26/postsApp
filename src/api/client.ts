import axios from "axios";

export const API_BASE_URL = "https://jsonplaceholder.typicode.com";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10_000,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});
