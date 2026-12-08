import { useState } from 'react';

function CounterSolution() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount((prev) => prev + 1);
  };

  const handleDecrement = () => {
    setCount((prev) => prev - 1);
  };

  const handleReset = () => {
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
        <button type="button" className="btn btn-secondary" onClick={handleDecrement}>
          Kurangi (-)
        </button>
        <button type="button" className="btn btn-outline" onClick={handleReset}>
          Reset
        </button>
        <button type="button" className="btn btn-primary" onClick={handleIncrement}>
          Tambah (+)
        </button>
      </div>
    </div>
  );
}

export default CounterSolution;
