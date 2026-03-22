import { TodoProvider } from './context/TodoContext';
import ErrorBoundary from './components/ErrorBoundary';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import styles from './App.module.css';

export default function App() {
  return (
    <ErrorBoundary>
      <TodoProvider>
        <div className={styles.container}>
          <header className={styles.header}>
            <h1 className={styles.title}>Todo App</h1>
            <p className={styles.subtitle}>오늘 할 일을 관리하세요</p>
          </header>
          <main className={styles.main}>
            <TodoInput />
            <TodoList />
          </main>
        </div>
      </TodoProvider>
    </ErrorBoundary>
  );
}
