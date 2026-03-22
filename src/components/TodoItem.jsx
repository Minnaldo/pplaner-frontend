import { useState } from 'react';
import { useTodoContext } from '../context/TodoContext';
import { formatDate } from '../utils/formatDate';
import styles from './TodoItem.module.css';

export default function TodoItem({ todo }) {
  const { toggleTodo, updateTodo, deleteTodo } = useTodoContext();
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [isDeleting, setIsDeleting] = useState(false);

  function handleEdit() {
    setEditTitle(todo.title);
    setIsEditing(true);
  }

  async function handleSave() {
    const trimmed = editTitle.trim();
    if (trimmed && trimmed !== todo.title) {
      await updateTodo(todo.id, trimmed);
    }
    setIsEditing(false);
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') setIsEditing(false);
  }

  async function handleDelete() {
    setIsDeleting(true);
    setTimeout(async () => {
      await deleteTodo(todo.id);
    }, 250);
  }

  return (
    <li className={`${styles.item} ${todo.completed ? styles.completed : ''} ${isDeleting ? styles.deleting : ''}`}>
      <label className={styles.checkbox}>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
        />
        <span className={styles.checkmark}></span>
      </label>

      {isEditing ? (
        <input
          className={styles.editInput}
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          onBlur={handleSave}
          onKeyDown={handleKeyDown}
          autoFocus
        />
      ) : (
        <div className={styles.content} onDoubleClick={handleEdit}>
          <span className={styles.title}>{todo.title}</span>
          <span className={styles.date}>{formatDate(todo.createdAt)}</span>
        </div>
      )}

      <div className={styles.actions}>
        {!isEditing && (
          <>
            <button className={styles.editBtn} onClick={handleEdit} title="수정">
              &#9998;
            </button>
            <button className={styles.deleteBtn} onClick={handleDelete} title="삭제">
              &times;
            </button>
          </>
        )}
      </div>
    </li>
  );
}
