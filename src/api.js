// src/api.js
const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:8000/api';

function getAuthHeaders() {
  const access = localStorage.getItem('access');
  return access ? { 'Authorization': `Bearer ${access}` } : {};
}

async function request(path, { method='GET', body=null, headers={}, queryParams } = {}) {
  let url = `${API_BASE}${path}`;
  if (queryParams) {
    const qs = new URLSearchParams(queryParams).toString();
    url += `?${qs}`;
  }
  const defaultHeaders = { 'Content-Type': 'application/json', ...getAuthHeaders() };
  if (body instanceof FormData) {
    delete defaultHeaders['Content-Type'];
  }
  const res = await fetch(url, {
    method,
    headers: { ...defaultHeaders, ...headers },
    body: body && !(body instanceof FormData) ? JSON.stringify(body) : body,
    credentials: 'include'
  });
  const text = await res.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch (e) { data = text; }
  if (!res.ok) {
    const err = new Error(data?.detail || res.statusText || 'API error');
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

export default {
  register: (payload) => request('/users/register/', { method: 'POST', body: payload }),
  login: (payload) => request('/users/login/', { method: 'POST', body: payload }),
  refresh: (payload) => request('/users/token/refresh/', { method: 'POST', body: payload }),
  listDonors: (q={}) => request('/donors/', { method: 'GET', queryParams: q }),
  profileDetail: (id) => request(`/profiles/${id}/`),
  updateProfile: (payload) => request('/profiles/update/', { method: 'PUT', body: payload }),
  sendRequest: (donorId, payload) => request(`/requests/send/${donorId}/`, { method: 'POST', body: payload }),
  donorRequests: () => request('/requests/donor/'),
  respondRequest: (reqId, payload) => request(`/requests/respond/${reqId}/`, { method: 'POST', body: payload }),
  patientRequests: () => request('/requests/patient/'),
  adminStats: () => request('/admin/stats/'),
};
