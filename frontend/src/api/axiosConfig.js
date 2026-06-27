import axios from 'axios';

// In production, VITE_API_BASE_URL points to the Render backend.
// In development, it's empty so the Vite proxy (/api → localhost:5000) handles it.
const instance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '',
  timeout: 15000,
});

// Attach JWT token to every request automatically
instance.interceptors.request.use((config) => {
  const userInfo = localStorage.getItem('userInfo');
  if (userInfo) {
    try {
      const user = JSON.parse(userInfo);
      if (user?.token) {
        config.headers.Authorization = `Bearer ${user.token}`;
      }
    } catch (_) {}
  }
  return config;
});

export default instance;
