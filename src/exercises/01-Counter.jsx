// Referensi PDF: Slide 6–12 (Hook useState, Events, & Membuat Counter Sederhana)
// TODO 1: Import { useState } dari 'react'
// Contoh: import { useState } from 'react';

import { useState } from "react";

function Counter() {
  // TODO 1: Ganti variabel biasa ini dengan useState(0)
  const [count, setCount] = useState(0);

  // TODO 2: Buat fungsi handler untuk menambah, mengurangi, dan mereset nilai state
   function handleIncrement() {
     setCount(count + 1);
   };
  function handleDecrement() {
    setCount(count - 1);
   };
  function handleReset () {
    setCount(0);
   };

  return (
    <div className="demo-card center-card">
      <h3>Counter Sederhana</h3>
      <p className="helper-text">
        Klik tombol di bawah untuk mengubah state <code>count</code>.
      </p>

      <p className="count-display" aria-live="polite">
        {count}
      </p>

      <div className="btn-group">
        {/* TODO 3: Hubungkan setiap tombol dengan event onClick */}
        {/* Contoh: <button type="button" className="btn btn-secondary" onClick={handleDecrement}>Kurangi (-)</button> */}
        <button type="button" className="btn btn-secondary"  onClick={handleDecrement}>
          Kurangi (-)
        </button>
        <button type="button" className="btn btn-outline"  onClick={handleReset}>
          Reset
        </button>
        <button type="button" className="btn btn-primary" onClick={handleIncrement}>
          Tambah (+)
        </button>
      </div>
    </div>
  );
}

export default Counter;
