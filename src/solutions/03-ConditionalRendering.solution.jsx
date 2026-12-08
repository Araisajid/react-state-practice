import { useState } from 'react';

function ConditionalRenderingSolution() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [unreadMessages, setUnreadMessages] = useState(5);

  return (
    <div className="demo-grid">
      <section className="sub-card">
        <h3>Pola 1: Operator Ternary (? :)</h3>
        <p className="helper-text">
          Menampilkan salah satu dari dua tampilan: tombol Login atau pesan selamat datang + Logout.
        </p>

        {isLoggedIn ? (
          <div className="auth-box">
            <p>
              <strong>Selamat datang kembali!</strong>
            </p>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setIsLoggedIn(false)}
            >
              Logout
            </button>
          </div>
        ) : (
          <div className="auth-box">
            <p className="muted">Anda belum masuk ke akun.</p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setIsLoggedIn(true)}
            >
              Login
            </button>
          </div>
        )}
      </section>

      <section className="sub-card">
        <h3>Pola 2: Operator Logika (&amp;&amp;)</h3>
        <p className="helper-text">
          Menampilkan notifikasi hanya jika jumlah pesan belum dibaca lebih dari 0.
        </p>

        {unreadMessages > 0 ? null : (
          <p className="muted">Tidak ada pesan baru saat ini.</p>
        )}

        {unreadMessages > 0 && (
          <p className="notif-badge" role="status" aria-live="polite">
            Anda memiliki <strong>{unreadMessages}</strong> pesan belum dibaca.
          </p>
        )}

        <div className="btn-group">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setUnreadMessages((prev) => prev + 1)}
          >
            +1 Pesan
          </button>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => setUnreadMessages(0)}
          >
            Tandai Dibaca (0)
          </button>
        </div>
      </section>
    </div>
  );
}

export default ConditionalRenderingSolution;
