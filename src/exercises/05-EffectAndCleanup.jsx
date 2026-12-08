// Referensi PDF: Slide 23–27 (Side Effect, Hook useEffect, Dependency Array, & Cleanup Function)
// TODO 1: Import { useState, useEffect } dari 'react'

import { useEffect, useState } from "react";

function TimerBox() {
  // TODO 4: Buat state 'seconds' dengan nilai awal 0
  const [seconds, setSeconds] = useState(0);

  // TODO 5: Buat useEffect dengan array dependensi kosong [] yang menjalankan setInterval setiap 1000ms
  // Di dalamnya:
  useEffect(() => {
  const timerId = setInterval(() => {
      console.log('Tick!');
      setSeconds((prev) => prev + 1);
    }, 1000);
  
    return () => {
      console.log('Membersihkan timer...');
      clearInterval(timerId);
    };
  }, [])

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

function EffectAndCleanup() {
  // TODO 2: Ubah variabel biasa ini menjadi useState
  const [count, setCount] = useState(0);
  const [showTimer, setShowTimer] = useState(true);

  // TODO 2 (Bagian A - Pola 1): useEffect dengan dependency array kosong []
  // Jalankan sekali saat komponen pertama kali dimuat:
  useEffect(() => {
    console.log('Komponen sudah dimuat!');
  }, []);

  // TODO 3 (Bagian A - Pola 2): useEffect dengan dependency [count]
  // Ubah judul tab browser setiap kali count berubah, dan kembalikan judul asal di cleanup:
  useEffect(() => {
    const originalTitle = document.title;
    document.title = `Anda mengklik ${count} kali`;
    return () => {
      document.title = originalTitle;
    };
  }, [count]);

  return (
    <div className="demo-grid">
      {/* Bagian A: Dependency Array */}
      <section className="sub-card">
        <h3>Bagian A: Dependency Array</h3>
        <p className="helper-text">
          Klik tombol untuk mengubah <code>count</code> dan perhatikan judul tab browser berubah.
        </p>

        <p className="count-display">{count}</p>

        {/* TODO 2: Hubungkan tombol dengan () => setCount(count + 1) */}
        <button type="button" className="btn btn-primary" onClick={() => setCount(count + 1)}>
          Klik (+1) &amp; Ubah Judul Tab
        </button>
      </section>

      {/* Bagian B: Cleanup Function */}
      <section className="sub-card">
        <h3>Bagian B: Cleanup Function</h3>
        <p className="helper-text">
          Sembunyikan komponen timer untuk menguji fungsi cleanup <code>clearInterval</code>.
        </p>

        <div className="stack-gap">
          {/* TODO 2: Hubungkan tombol dengan () => setShowTimer((prev) => !prev) */}
          <button type="button" className="btn btn-secondary" onClick={() => setShowTimer(!showTimer)}>
            {showTimer ? 'Sembunyikan Timer' : 'Tampilkan Timer'}
          </button>

          {showTimer && <TimerBox />}
        </div>
      </section>
    </div>
  );
}

export default EffectAndCleanup;
