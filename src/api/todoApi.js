import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

export const getTodos = () => api.get("/todos");
export const getTodo = (id) => api.get(`/todos/${id}`);
export const createTodo = (payload) => api.post("/todos", payload);
export const updateTodo = (id, payload) => api.put(`/todos/${id}`, payload);
export const deleteTodo = (id) => api.delete(`/todos/${id}`);

export default api;
