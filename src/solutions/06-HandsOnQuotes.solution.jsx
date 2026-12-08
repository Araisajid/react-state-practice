import { useEffect, useState } from 'react';
import { fetchRandomQuote } from '../data/mockQuotes';

function HandsOnQuotesSolution() {
  const [quote, setQuote] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadQuote = async (previousId = null) => {
    setIsLoading(true);
    const nextQuote = await fetchRandomQuote(previousId);
    setQuote(nextQuote);
    setIsLoading(false);
  };

  useEffect(() => {
    let cancelled = false;

    async function init() {
      setIsLoading(true);
      const initialQuote = await fetchRandomQuote();
      if (!cancelled) {
        setQuote(initialQuote);
        setIsLoading(false);
      }
    }

    init();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="demo-card">
      <div className="card-row">
        <div>
          <h3>Generator Kutipan Coding (Offline Mock API)</h3>
          <p className="helper-text">
            Mengambil kutipan otomatis saat komponen dimuat, lalu bisa dimuat ulang lewat tombol.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-primary"
          onClick={() => loadQuote(quote?.id ?? null)}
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
        ) : null}
      </div>
    </div>
  );
}

export default HandsOnQuotesSolution;
