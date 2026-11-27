import api from './api';

const employeeService = {
  getAll: () => api.get('/employees'),
  getById: (id) => api.get(`/employees/${id}`),
  create: (data) => api.post('/employees', data),
  update: (id, data) => api.put(`/employees/${id}`, data),
  remove: (id) => api.delete(`/employees/${id}`),
  search: (q) => api.get('/employees/search', { params: { q } }),
  getDashboard: () => api.get('/dashboard'),
};

export default employeeService;
