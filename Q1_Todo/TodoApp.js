import React, { useState } from 'react';
import './TodoApp.css';

export default function TodoApp() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Review project proposal', done: false },
    { id: 2, text: 'Schedule team standup', done: true },
    { id: 3, text: 'Fix login bug', done: false },
  ]);
  const [input, setInput] = useState('');
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState('');

  const addTask = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setTasks(prev => [...prev, { id: Date.now(), text: trimmed, done: false }]);
    setInput('');
  };

  const deleteTask = (id) => setTasks(prev => prev.filter(t => t.id !== id));

  const toggleTask = (id) =>
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));

  const startEdit = (task) => {
    setEditId(task.id);
    setEditText(task.text);
  };

  const saveEdit = (id) => {
    const trimmed = editText.trim();
    if (!trimmed) return;
    setTasks(prev => prev.map(t => t.id === id ? { ...t, text: trimmed } : t));
    setEditId(null);
  };

  const pending = tasks.filter(t => !t.done).length;

  return (
    <div className="todo-wrap">
      <header className="todo-header">
        <h1>Task Manager</h1>
        <span className="todo-badge">{pending} pending</span>
      </header>

      <div className="todo-input-row">
        <input
          className="todo-input"
          placeholder="Add a new task…"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addTask()}
        />
        <button className="todo-add-btn" onClick={addTask}>+ Add</button>
      </div>

      <ul className="todo-list">
        {tasks.map(task => (
          <li key={task.id} className={`todo-item ${task.done ? 'done' : ''}`}>
            <button className="todo-check" onClick={() => toggleTask(task.id)}>
              {task.done ? '✓' : ''}
            </button>

            {editId === task.id ? (
              <input
                className="todo-edit-input"
                value={editText}
                autoFocus
                onChange={e => setEditText(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter') saveEdit(task.id);
                  if (e.key === 'Escape') setEditId(null);
                }}
                onBlur={() => saveEdit(task.id)}
              />
            ) : (
              <span className="todo-text" onDoubleClick={() => startEdit(task)}>
                {task.text}
              </span>
            )}

            <div className="todo-actions">
              <button className="todo-edit-btn" onClick={() => startEdit(task)} title="Edit">✎</button>
              <button className="todo-del-btn" onClick={() => deleteTask(task.id)} title="Delete">✕</button>
            </div>
          </li>
        ))}
        {tasks.length === 0 && (
          <li className="todo-empty">No tasks yet. Add one above!</li>
        )}
      </ul>

      <footer className="todo-footer">
        {tasks.filter(t => t.done).length > 0 && (
          <button
            className="todo-clear-btn"
            onClick={() => setTasks(prev => prev.filter(t => !t.done))}
          >
            Clear completed ({tasks.filter(t => t.done).length})
          </button>
        )}
      </footer>
    </div>
  );
}
