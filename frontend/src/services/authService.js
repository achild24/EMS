import api from './api';

const authService = {
  login: (credentials) => api.post('/auth/login', credentials),

  logout: () => {
    localStorage.removeItem('ems_token');
    localStorage.removeItem('ems_user');
    return api.post('/auth/logout').catch(() => {});
  },

  getUser: () => {
    try {
      return JSON.parse(localStorage.getItem('ems_user'));
    } catch {
      return null;
    }
  },

  isLoggedIn: () => !!localStorage.getItem('ems_token'),
};

export default authService;
