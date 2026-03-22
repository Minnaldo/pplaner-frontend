import { createContext, useContext } from 'react';
import { useTodos } from '../hooks/useTodos';

const TodoContext = createContext(null);

export function TodoProvider({ children }) {
  const todoActions = useTodos();
  return (
    <TodoContext.Provider value={todoActions}>
      {children}
    </TodoContext.Provider>
  );
}

export function useTodoContext() {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error('useTodoContext는 TodoProvider 내에서 사용해야 합니다.');
  }
  return context;
}
