import { useState } from 'react';

function TodoTugasSolution() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed) return;

    const newTodo = {
      id: Date.now(),
      text: trimmed,
    };

    setTodos((prevTodos) => [...prevTodos, newTodo]);
    setInputValue('');
  };

  const handleDelete = (idToDelete) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== idToDelete));
  };

  return (
    <div className="demo-card">
      <h3>Tugas: Aplikasi To-Do List Sederhana</h3>

      <form className="todo-form" onSubmit={handleSubmit}>
        <div className="field todo-field">
          <label htmlFor="todo-input-solution">Tugas Baru</label>
          <input
            id="todo-input-solution"
            name="todo"
            type="text"
            className="input"
            placeholder="Contoh: Belajar useState dan useEffect..."
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
          />
        </div>

        <button type="submit" className="btn btn-primary todo-submit">
          Tambah
        </button>
      </form>

      {todos.length === 0 ? (
        <p className="empty-state">Tidak ada tugas.</p>
      ) : (
        <ul className="todo-list">
          {todos.map((todo) => (
            <li key={todo.id} className="todo-item">
              <span>{todo.text}</span>
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => handleDelete(todo.id)}
              >
                Hapus
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TodoTugasSolution;
