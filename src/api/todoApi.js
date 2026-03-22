import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  timeout: 5000,
  headers: { 'Content-Type': 'application/json' }
});

export const todoApi = {
  getAll:  ()          => api.get('/todos'),
  getById: (id)        => api.get(`/todos/${id}`),
  create:  (title)     => api.post('/todos', { title }),
  update:  (id, data)  => api.put(`/todos/${id}`, data),
  delete:  (id)        => api.delete(`/todos/${id}`)
};
