import { useEffect, useState } from 'react';

function TimerBoxSolution() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const timerId = setInterval(() => {
      console.log('Tick!');
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => {
      console.log('Membersihkan timer...');
      clearInterval(timerId);
    };
  }, []);

  return (
    <div className="timer-box">
      <p className="timer-label">Timer aktif (detik):</p>
      <p className="count-display">{seconds} dtk</p>
      <p className="helper-text">
        Buka DevTools Console (F12) untuk melihat log <code>Tick!</code> dan{' '}
        <code>Membersihkan timer...</code> saat timer disembunyikan.
      </p>
    </div>
  );
}

function EffectAndCleanupSolution() {
  const [count, setCount] = useState(0);
  const [showTimer, setShowTimer] = useState(true);

  useEffect(() => {
    console.log('Komponen sudah dimuat!');
  }, []);

  useEffect(() => {
    const originalTitle = document.title;
    document.title = `Anda mengklik ${count} kali`;
    return () => {
      document.title = originalTitle;
    };
  }, [count]);

  return (
    <div className="demo-grid">
      <section className="sub-card">
        <h3>Bagian A: Dependency Array</h3>
        <p className="helper-text">
          Klik tombol untuk mengubah <code>count</code> dan perhatikan judul tab browser berubah.
        </p>

        <p className="count-display">{count}</p>

        <button
          type="button"
          className="btn btn-primary"
          onClick={() => setCount((prev) => prev + 1)}
        >
          Klik (+1) &amp; Ubah Judul Tab
        </button>
      </section>

      <section className="sub-card">
        <h3>Bagian B: Cleanup Function</h3>
        <p className="helper-text">
          Sembunyikan komponen timer untuk menguji fungsi cleanup <code>clearInterval</code>.
        </p>

        <div className="stack-gap">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setShowTimer((prev) => !prev)}
          >
            {showTimer ? 'Sembunyikan Timer' : 'Tampilkan Timer'}
          </button>

          {showTimer && <TimerBoxSolution />}
        </div>
      </section>
    </div>
  );
}

export default EffectAndCleanupSolution;
