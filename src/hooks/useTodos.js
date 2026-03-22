import { useState, useEffect, useCallback } from 'react';
import { todoApi } from '../api/todoApi';

export function useTodos() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTodos = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const { data } = await todoApi.getAll();
      setTodos(data);
    } catch (err) {
      setError('할 일 목록을 불러오는데 실패했습니다.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  async function addTodo(title) {
    try {
      const { data } = await todoApi.create(title);
      setTodos(prev => [data, ...prev]);
    } catch (err) {
      setError('할 일 추가에 실패했습니다.');
    }
  }

  async function toggleTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (!todo) return;
    try {
      const { data } = await todoApi.update(id, { completed: !todo.completed });
      setTodos(prev => prev.map(t => t.id === id ? data : t));
    } catch (err) {
      setError('상태 변경에 실패했습니다.');
    }
  }

  async function updateTodo(id, title) {
    try {
      const { data } = await todoApi.update(id, { title });
      setTodos(prev => prev.map(t => t.id === id ? data : t));
    } catch (err) {
      setError('수정에 실패했습니다.');
    }
  }

  async function deleteTodo(id) {
    try {
      await todoApi.delete(id);
      setTodos(prev => prev.filter(t => t.id !== id));
    } catch (err) {
      setError('삭제에 실패했습니다.');
    }
  }

  function clearError() {
    setError(null);
  }

  return { todos, loading, error, addTodo, toggleTodo, updateTodo, deleteTodo, clearError };
}
