// Referensi PDF: Slide 17–19 (Conditional Rendering: Operator Ternary & Operator Logika &&)
// TODO 1: Import { useState } dari 'react'

import { useState } from "react";

function ConditionalRendering() {
  // TODO 2: Ubah variabel biasa ini menjadi state menggunakan useState
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [unreadMessages, setUnreadMessages] = useState(5);

  return (
    <div className="demo-grid">
      {/* Pola 1: Operator Ternary (kondisi ? <JSX1 /> : <JSX2 />) */}
      <section className="sub-card">
        <h3>Pola 1: Operator Ternary (? :)</h3>
        <p className="helper-text">
          Menampilkan salah satu dari dua tampilan: tombol Login atau pesan selamat datang + Logout.
        </p>

        {/* TODO 3: Ganti blok statis di bawah dengan operator ternary: */}
            {isLoggedIn ? (
              <div className="auth-box">
                <p>Selamat datang kembali!</p>
                <button type="button" className="btn btn-secondary" onClick={() => setIsLoggedIn(false)}>
                  Logout
                </button>
              </div>
            ) : (
               <div className="auth-box">
          <p className="muted">
            Status saat ini: <strong>{isLoggedIn ? 'Sudah Login' : 'Belum Login'}</strong>
          </p>
          <button type="button" className="btn btn-primary" onClick={() => setIsLoggedIn(true)}>
            Login
          </button>
        </div>
            )}
      </section>

      {/* Pola 2: Operator Logika && (kondisi && <JSX />) */}
      <section className="sub-card">
        <h3>Pola 2: Operator Logika (&amp;&amp;)</h3>
        <p className="helper-text">
          Menampilkan notifikasi hanya jika jumlah pesan belum dibaca lebih dari 0.
        </p>

        {/* TODO 4: Gunakan operator && untuk menampilkan badge hanya saat unreadMessages > 0: */}
            {unreadMessages > 0 && (
              <p className="notif-badge">
                Anda memiliki <strong>{unreadMessages}</strong> pesan belum dibaca.
              </p>
            )}

            {
              unreadMessages == 0 && (
              <div>
                <p>Tidak Ada Pesan Baru Saat Ini</p>
              </div>  
              )
            }
       
        {/* TODO 5: Hubungkan tombol di bawah dengan setUnreadMessages */}
        <div className="btn-group">
          <button type="button" className="btn btn-primary" onClick={() => setUnreadMessages(unreadMessages + 1)}>
            +1 Pesan
          </button>
          <button type="button" className="btn btn-outline" onClick={() => setUnreadMessages(0)}>
            Tandai Dibaca (0)
          </button>
        </div>
      </section>
    </div>
  );
}

export default ConditionalRendering;
