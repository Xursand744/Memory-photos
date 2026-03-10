import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.dispatchEvent(new Event('auth-change'));
    }
    return Promise.reject(err);
  }
);

export const authApi = {
  register: (data: { username: string; email: string; password: string }) =>
    api.post<{ user: import('../types').User; token: string }>('/auth/register', data),
  login: (data: { email: string; password: string }) =>
    api.post<{ user: import('../types').User; token: string }>('/auth/login', data),
};

export const usersApi = {
  getProfile: () => api.get<import('../types').User>('/users/profile'),
};

export const photosApi = {
  getPhotos: (page = 1, limit = 12) =>
    api.get<import('../types').PhotosResponse>('/photos', { params: { page, limit } }),
  getMyPhotos: (page = 1, limit = 24) =>
    api.get<import('../types').PhotosResponse>('/photos/my', { params: { page, limit } }),
  getPhoto: (id: string) => api.get<import('../types').Photo>(`/photos/${id}`),
  upload: (formData: FormData) =>
    api.post<import('../types').Photo>('/photos/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  delete: (id: string) => api.delete(`/photos/${id}`),
  like: (id: string) => api.post<import('../types').Photo>(`/photos/${id}/like`),
};

export default api;
