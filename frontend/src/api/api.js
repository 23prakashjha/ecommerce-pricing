import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api';

export async function fetchPrice(params, userId) {
  const resp = await axios.post(`${API_BASE}/pricing/get?userId=${userId || ''}`, params, {
    withCredentials: true, // required for sticky cookies
  });
  return resp.data;
}
