import { useState } from 'react';
import { MODULES } from './modules';

function App() {
  const [activeModuleId, setActiveModuleId] = useState(MODULES[0].id);
  const [mode, setMode] = useState('exercise'); // 'exercise' | 'solution'

  const activeIndex = MODULES.findIndex((item) => item.id === activeModuleId);
  const currentModule = MODULES[activeIndex] ?? MODULES[0];

  const handleSelectModule = (moduleId) => {
    setActiveModuleId(moduleId);
    // Reset ke mode Latihan agar solusi modul berikutnya tidak langsung terbuka
    setMode('exercise');
  };

  const handlePrev = () => {
    if (activeIndex > 0) {
      handleSelectModule(MODULES[activeIndex - 1].id);
    }
  };

  const handleNext = () => {
    if (activeIndex < MODULES.length - 1) {
      handleSelectModule(MODULES[activeIndex + 1].id);
    }
  };

  const ActiveComponent =
    mode === 'solution' ? currentModule.SolutionComponent : currentModule.ExerciseComponent;

  const displayedFilePath =
    mode === 'solution' ? currentModule.solutionPath : currentModule.filePath;

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand-header">
          <span className="brand-tag">Template Mentoring React</span>
          <h1 className="brand-title">State, Events &amp; UI Dinamis</h1>
          <p className="brand-subtitle">Panduan praktik berdasarkan materi PDF Karisma Academy</p>
        </div>

        <nav className="module-nav" aria-label="Daftar Modul Latihan">
          {MODULES.map((mod) => {
            const isActive = mod.id === currentModule.id;
            return (
              <button
                key={mod.id}
                type="button"
                className={`nav-item ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleSelectModule(mod.id)}
              >
                <span className="nav-number">{mod.number}</span>
                <span className="nav-meta">
                  <span className="nav-title">{mod.title}</span>
                  <span className="nav-slides">
                    {mod.bab} · {mod.slides}
                  </span>
                </span>
              </button>
            );
          })}
        </nav>
      </aside>

      <main className="workspace">
        <header className="workspace-header">
          <div className="header-info">
            <div className="badge-row">
              <span className="badge badge-indigo">{currentModule.bab}</span>
              <span className="badge badge-amber">{currentModule.slides}</span>
            </div>
            <h2 className="module-heading">
              {currentModule.number}. {currentModule.title}
            </h2>
            <p className="file-path-line">
              File aktif: <code className="file-pill">{displayedFilePath}</code>
            </p>
          </div>

          <div className="mode-switcher" role="group" aria-label="Pilih Mode Tampilan">
            <button
              type="button"
              className={`mode-btn ${mode === 'exercise' ? 'is-selected' : ''}`}
              aria-pressed={mode === 'exercise'}
              onClick={() => setMode('exercise')}
            >
              Mode Latihan
            </button>
            <button
              type="button"
              className={`mode-btn ${mode === 'solution' ? 'is-selected' : ''}`}
              aria-pressed={mode === 'solution'}
              onClick={() => setMode('solution')}
            >
              Target Hasil (Solusi)
            </button>
          </div>
        </header>

        <section className="goals-panel" aria-label="Tujuan Pembelajaran">
          <h3 className="goals-title">Target Konsep Modul Ini:</h3>
          <ul className="goals-list">
            {currentModule.goals.map((goal) => (
              <li key={goal}>{goal}</li>
            ))}
          </ul>
        </section>

        {mode === 'solution' && (
          <div className="solution-banner" role="note">
            <strong>Mode Target Hasil (Solusi):</strong> Kamu sedang melihat pratinjau hasil jadi dari{' '}
            <code>{currentModule.solutionPath}</code>. Kembali ke <strong>Mode Latihan</strong> untuk
            live-coding di <code>{currentModule.filePath}</code>.
          </div>
        )}

        <section className="stage" aria-label="Area Praktik Komponen">
          <ActiveComponent key={`${currentModule.id}-${mode}`} />
        </section>

        <footer className="workspace-footer">
          <button
            type="button"
            className="btn btn-outline"
            onClick={handlePrev}
            disabled={activeIndex <= 0}
          >
            ← Modul Sebelumnya
          </button>
          <span className="step-counter">
            Modul {activeIndex + 1} dari {MODULES.length}
          </span>
          <button
            type="button"
            className="btn btn-outline"
            onClick={handleNext}
            disabled={activeIndex >= MODULES.length - 1}
          >
            Modul Berikutnya →
          </button>
        </footer>
      </main>
    </div>
  );
}

export default App;
