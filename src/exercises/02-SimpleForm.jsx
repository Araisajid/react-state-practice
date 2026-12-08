// Referensi PDF: Slide 13–15 (Bekerja dengan Form: Controlled Components)
// TODO 1: Import { useState } dari 'react'

import { useState } from "react";

function SimpleForm() {
  // TODO 1: Buat state 'name' untuk nilai input (awal '') dan 'submittedName' untuk pesan hasil submit (awal '')
  const [name, setName] = useState('');
  const [submittedName, setSubmittedName] = useState('');
  
  // TODO 2: Buat handler untuk event 'onChange'
  function handleInputChange (event) {
    setName(event.target.value);
  };

  // TODO 3: Buat handler untuk event 'onSubmit'
  // Jangan lupa panggil event.preventDefault() agar halaman tidak me-refresh!
  function handleSubmit (event) {
    event.preventDefault();
    if (!name.trim()) return;
    setSubmittedName(name.trim());
  };

  return (
    <div className="demo-card">
      <h3>Form Sederhana (Controlled Component)</h3>

      {/* TODO 4: Hubungkan form dengan onSubmit={handleSubmit} */}
      <form className="stack-form" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="student-name">Nama:</label>
          {/* TODO 4: Jadikan input terkontrol dengan menambahkan value={name} dan onChange={handleInputChange} */}
          <input
            id="student-name"
            name="name"
            type="text"
            className="input"
            placeholder="Ketik namamu..."
            autoComplete="name"
            onChange={handleInputChange}
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Kirim
        </button>
      </form>

      <div className="preview-box">
        <p>
          Nama yang kamu ketik: <strong>{name || '(belum diisi)'}</strong>
        </p>
      </div>

      <p className="status-box" role="status" aria-live="polite">
        {submittedName
          ? `Halo, ${submittedName}! Namamu sudah tersimpan.`
          : 'Silakan ketik nama lalu klik tombol Kirim.'}
      </p>
    </div>
  );
}

export default SimpleForm;
