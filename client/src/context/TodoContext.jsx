import { createContext, useState, useContext } from 'react';
import api from '../utils/api';

const TodoContext = createContext();

export const useTodos = () => useContext(TodoContext);

export const TodoProvider = ({ children }) => {
  const [todos, setTodos] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchTodos = async (pageNumber = 1, keyword = '') => {
    setLoading(true);
    try {
      const { data } = await api.get(`/todos?pageNumber=${pageNumber}&keyword=${keyword}`);
      setTodos(data.todos);
      setPage(data.page);
      setTotalPages(data.pages);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const { data } = await api.get('/todos/stats');
      setStats(data);
    } catch (err) {
      console.error(err);
    }
  };

  const createTodo = async (todoData) => {
    try {
      const { data } = await api.post('/todos', todoData);
      setTodos([data, ...todos]);
      fetchStats();
      return data;
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      throw err;
    }
  };

  const updateTodo = async (id, updatedData) => {
    try {
      const { data } = await api.put(`/todos/${id}`, updatedData);
      setTodos(todos.map((todo) => (todo._id === id ? data : todo)));
      fetchStats();
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await api.delete(`/todos/${id}`);
      setTodos(todos.filter((todo) => todo._id !== id));
      fetchStats();
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  return (
    <TodoContext.Provider
      value={{
        todos,
        stats,
        loading,
        error,
        page,
        totalPages,
        fetchTodos,
        fetchStats,
        createTodo,
        updateTodo,
        deleteTodo,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
};
