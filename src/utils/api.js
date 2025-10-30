// src/utils/api.js
const API_BASE = process.env.REACT_APP_API_BASE || "http://127.0.0.1:8000/api";

export function authHeaders(json = true) {
  const token = localStorage.getItem("access");
  const headers = {};
  if (token) headers["Authorization"] = `Bearer ${token}`;
  if (json) headers["Content-Type"] = "application/json";
  return headers;
}

export default API_BASE;
