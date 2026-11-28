import axios from "axios";

export const API_BASE_URL = "https://jsonplaceholder.typicode.com";

/* Axios create api client handler 
  * used for /posts and /comments
*/
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10_000,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});
