import { PROT_COLORS } from '../data/index.js';
import MealCard from './MealCard.jsx';

export default function DayView({ dia, semanaIdx, onOpenRecipe }) {
  const pc = PROT_COLORS[dia.protColor] || PROT_COLORS.green;

  return (
    <>
      <div className="day-summary">
        <div className="summary-chip">
          <span className="s-val">1,900</span>
          <span className="s-lbl">Kcal</span>
        </div>
        <div className="summary-chip">
          <span className="s-val">6</span>
          <span className="s-lbl">Momentos</span>
        </div>
      </div>

      <div className="protein-strip" style={{ background: pc.bg, borderColor: pc.border }}>
        <div className="dot" style={{ background: pc.dot }}></div>
        <span style={{ color: pc.text }}>{dia.proteinaBloque}</span>
      </div>

      {dia.comidas.map((c, i) => (
        <MealCard key={i} comida={c} semanaIdx={semanaIdx} onOpenRecipe={onOpenRecipe} />
      ))}

      <div className="supp-bar">
        <span className="supp-label">SUPLEMENTOS DIARIOS</span>
        <span className="supp-pill">💊 Omega 3 — 2 cáps. post-desayuno</span>
        <span className="supp-pill">🧲 Citrato de Mg 300mg — post-cena</span>
        <span className="supp-pill">💧 3 litros de agua</span>
      </div>
    </>
  );
}
