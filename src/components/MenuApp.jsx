import { useState, useEffect } from 'react';
import { SEMANAS } from '../data/index.js';
import { getTodayKey } from '../utils.js';
import DayView from './DayView.jsx';
import RecipeModal from './RecipeModal.jsx';

export default function MenuApp() {
  const [semanaIdx, setSemanaIdx] = useState(SEMANAS.length - 1);
  const [dayKey, setDayKey] = useState(() => {
    const todayKey = getTodayKey();
    const dias = SEMANAS[SEMANAS.length - 1].dias;
    return dias.find((d) => d.key === todayKey) ? todayKey : dias[0].key;
  });
  const [hideGramos, setHideGramos] = useState(false);
  const [recipeModal, setRecipeModal] = useState(null); // { recetaKey, nombreComida } | null

  useEffect(() => {
    document.body.classList.toggle('hide-gramos', hideGramos);
  }, [hideGramos]);

  function handleSemanaChange(idx) {
    setSemanaIdx(idx);
    const todayKey = getTodayKey();
    const dias = SEMANAS[idx].dias;
    setDayKey(dias.find((d) => d.key === todayKey) ? todayKey : dias[0].key);
  }

  const semana = SEMANAS[semanaIdx];
  const dia = semana.dias.find((d) => d.key === dayKey) || semana.dias[0];

  return (
    <>
      <header className="menu-header">
        <div className="header-top">
          <div className="header-icon">🥗</div>
          <div>
            <div className="header-title">Menú Semanal</div>
            <div className="header-sub">HISTORIAL · 1,900 KCAL</div>
          </div>
          <button
            className={'gramos-toggle' + (!hideGramos ? ' active' : '')}
            onClick={() => setHideGramos((v) => !v)}
          >
            ⚖️ Gramos
          </button>
        </div>
        <div className="week-nav">
          {SEMANAS.map((s, idx) => (
            <button
              key={s.semana}
              className={'week-btn' + (idx === semanaIdx ? ' active' : '')}
              onClick={() => handleSemanaChange(idx)}
            >
              {s.titulo.toUpperCase()}
            </button>
          ))}
        </div>
      </header>

      <div className="day-nav-wrap">
        <nav className="day-nav">
          {semana.dias.map((d) => (
            <button
              key={d.key}
              className={'day-btn' + (d.key === dayKey ? ' active' : '')}
              onClick={() => setDayKey(d.key)}
            >
              <span className="day-emoji">{d.emoji}</span>
              <span>{d.label}</span>
              <span className="day-label">{d.nombre.slice(0, 3)}</span>
            </button>
          ))}
        </nav>
      </div>

      <main className="menu-main">
        <DayView dia={dia} semanaIdx={semanaIdx} onOpenRecipe={setRecipeModal} />
      </main>

      <RecipeModal state={recipeModal} semanaIdx={semanaIdx} onClose={() => setRecipeModal(null)} />
    </>
  );
}
