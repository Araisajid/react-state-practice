import { useState } from 'react';

function SimpleFormSolution() {
  const [name, setName] = useState('');
  const [submittedName, setSubmittedName] = useState('');

  const handleInputChange = (event) => {
    setName(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const cleaned = name.trim();
    if (!cleaned) {
      setSubmittedName('');
      return;
    }
    setSubmittedName(cleaned);
  };

  return (
    <div className="demo-card">
      <h3>Form Sederhana (Controlled Component)</h3>

      <form className="stack-form" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="student-name-solution">Nama:</label>
          <input
            id="student-name-solution"
            name="name"
            type="text"
            className="input"
            placeholder="Ketik namamu..."
            autoComplete="name"
            value={name}
            onChange={handleInputChange}
            required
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

export default SimpleFormSolution;
