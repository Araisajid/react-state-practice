// Referensi PDF: Slide 29 (TUGAS — Membuat Aplikasi To-Do List Sederhana)
// Checklist sesuai Slide 29:
// 1. State array todos: const [todos, setTodos] = useState([]);
// 2. State string inputValue: const [inputValue, setInputValue] = useState('');
// 3. <form> dengan onSubmit berisi <input> dan tombol tambah.
// 4. Input (onChange): memperbarui inputValue setiap kali diketik.
// 5. Tombol Hapus (onClick): menghapus tugas yang sesuai dari array.
// 6. Gunakan .map() untuk menampilkan setiap tugas dalam array todos.
// 7. Jika array kosong (todos.length === 0), tampilkan pesan "Tidak ada tugas."

// TODO 1: Import { useState } dari 'react'

function TodoTugas() {
  // TODO 2: Buat state 'todos' (awal []) dan 'inputValue' (awal '')
  // const [todos, setTodos] = useState([]);
  // const [inputValue, setInputValue] = useState('');
  const todos = [];
  const inputValue = '';

  // TODO 3: Buat handler handleSubmit(event) untuk menambah tugas baru
  // - Panggil event.preventDefault()
  // - Abaikan jika inputValue.trim() kosong
  // - Tambahkan objek { id: Date.now(), text: inputValue.trim() } ke todos:
  //   setTodos([...todos, newTodo])
  // - Kosongkan kembali inputValue: setInputValue('')

  // TODO 4: Buat handler handleDelete(idToDelete) untuk menghapus tugas
  // Tips: Gunakan todos.filter((todo) => todo.id !== idToDelete)

  return (
    <div className="demo-card">
      <h3>Tugas: Aplikasi To-Do List Sederhana</h3>

      {/* TODO 5: Hubungkan form dengan onSubmit */}
      <form className="todo-form">
        <div className="field todo-field">
          <label htmlFor="todo-input">Tugas Baru</label>
          {/* TODO 5: Tambahkan value={inputValue} dan onChange={(e) => setInputValue(e.target.value)} */}
          <input
            id="todo-input"
            name="todo"
            type="text"
            className="input"
            placeholder="Contoh: Belajar useState dan useEffect..."
            value={inputValue}
            readOnly
          />
        </div>

        <button type="submit" className="btn btn-primary todo-submit">
          Tambah
        </button>
      </form>

      {/* TODO 6 & 7: Tampilkan "Tidak ada tugas." jika todos.length === 0,
          atau render daftar <ul> menggunakan todos.map() dengan key={todo.id}
          dan tombol Hapus pada setiap item */}
      {todos.length === 0 ? (
        <p className="empty-state">Tidak ada tugas.</p>
      ) : (
        <ul className="todo-list">
          {todos.map((todo) => (
            <li key={todo.id} className="todo-item">
              <span>{todo.text}</span>
              <button type="button" className="btn btn-danger">
                Hapus
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TodoTugas;
