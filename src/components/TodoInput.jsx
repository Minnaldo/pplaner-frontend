import { useState } from 'react';
import { useTodoContext } from '../context/TodoContext';
import styles from './TodoInput.module.css';

export default function TodoInput() {
  const [title, setTitle] = useState('');
  const { addTodo } = useTodoContext();

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    await addTodo(trimmed);
    setTitle('');
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        className={styles.input}
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="할 일을 입력하세요"
        autoFocus
      />
      <button className={styles.button} type="submit">
        추가
      </button>
    </form>
  );
}
