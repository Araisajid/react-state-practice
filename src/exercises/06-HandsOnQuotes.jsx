// Referensi PDF: Slide 28 (Hands On)
// Tujuan Hands On:
// 1. Mengimplementasikan useState untuk menyimpan data.
// 2. Menggunakan useEffect untuk memanggil fungsi tersebut saat komponen pertama kali dimuat.
// 3. Menangani event klik (onClick) untuk memanggil kembali fungsi yang sama.

// TODO 1: Import { useState, useEffect } dari 'react'
import { fetchRandomQuote } from '../data/mockQuotes';

function HandsOnQuotes() {
  // TODO 2: Buat state 'quote' (awal null) dan 'isLoading' (awal false)
  // const [quote, setQuote] = useState(null);
  // const [isLoading, setIsLoading] = useState(false);
  const quote = null;
  const isLoading = false;

  // TODO 3: Buat fungsi async loadQuote() yang:
  // - Mengubah isLoading menjadi true
  // - Memanggil await fetchRandomQuote(quote?.id)
  // - Menyimpan hasilnya ke state quote
  // - Mengubah isLoading kembali menjadi false
  const handleLoadQuote = async () => {
    void fetchRandomQuote;
  };

  // TODO 4: Panggil loadQuote saat komponen pertama kali dimuat menggunakan useEffect(..., [])
  // Tips: Untuk mencegah update state jika komponen sudah di-unmount saat menunggu 500ms,
  // kamu bisa memakai variabel boolean `let cancelled = false` di dalam useEffect.

  return (
    <div className="demo-card">
      <div className="card-row">
        <div>
          <h3>Generator Kutipan Coding (Offline Mock API)</h3>
          <p className="helper-text">
            Mengambil kutipan otomatis saat komponen dimuat, lalu bisa dimuat ulang lewat tombol.
          </p>
        </div>

        {/* TODO 5: Hubungkan onClick={handleLoadQuote} dan disable tombol saat isLoading === true */}
        <button
          type="button"
          className="btn btn-primary"
          onClick={handleLoadQuote}
          disabled={isLoading}
        >
          {isLoading ? 'Memuat...' : 'Ambil Kutipan Baru'}
        </button>
      </div>

      <div className="quote-box" role="status" aria-live="polite">
        {isLoading ? (
          <p className="muted">Sedang mengambil kutipan...</p>
        ) : quote ? (
          <blockquote>
            <p className="quote-text">“{quote.text}”</p>
            <footer className="quote-meta">
              — <strong>{quote.author}</strong> · <span className="pill">{quote.category}</span>
            </footer>
          </blockquote>
        ) : (
          <p className="muted">
            Belum ada kutipan yang dimuat. Selesaikan <code>TODO</code> di file{' '}
            <code>src/exercises/06-HandsOnQuotes.jsx</code>!
          </p>
        )}
      </div>
    </div>
  );
}

export default HandsOnQuotes;
