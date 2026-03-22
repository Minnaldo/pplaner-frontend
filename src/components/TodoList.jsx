import { useTodoContext } from '../context/TodoContext';
import TodoItem from './TodoItem';
import Loading from './Loading';
import styles from './TodoList.module.css';

export default function TodoList() {
  const { todos, loading, error, clearError } = useTodoContext();

  if (loading) return <Loading />;

  if (error) {
    return (
      <div className={styles.error}>
        <p>{error}</p>
        <button onClick={clearError}>닫기</button>
      </div>
    );
  }

  if (todos.length === 0) {
    return (
      <div className={styles.empty}>
        <p className={styles.emptyIcon}>&#128221;</p>
        <p className={styles.emptyText}>할 일이 없습니다</p>
        <p className={styles.emptyHint}>위 입력란에 새로운 할 일을 추가해보세요!</p>
      </div>
    );
  }

  return (
    <ul className={styles.list}>
      {todos.map(todo => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
}
