import { RECETAS_POR_SEMANA } from '../data/index.js';
import { getRecipeKey } from '../utils.js';

export default function MealCard({ comida, semanaIdx, onOpenRecipe }) {
  const recetaKey = getRecipeKey(comida);
  const recetasSemana = RECETAS_POR_SEMANA[semanaIdx];
  const tieneReceta = recetaKey && recetasSemana && recetasSemana[recetaKey];

  return (
    <div className={`meal-card is-${comida.tipo}`}>
      <div className="meal-header">
        <span className="meal-icon">{comida.icon}</span>
        <div>
          <div className="meal-name">{comida.nombre}</div>
          <div className="meal-time">{comida.hora}</div>
        </div>
        <span className="meal-tag">{comida.tag}</span>
      </div>

      <div className="meal-items">
        {comida.items.map((item, i) => (
          <div className="meal-item" key={i}>
            <div className="item-bullet"></div>
            <span className="item-name">{item.name}</span>
            <div className="item-measures">
              <span className="item-porcion">{item.porcion}</span>
              <span className="item-gramos">{item.gramos}</span>
            </div>
          </div>
        ))}
      </div>

      {comida.tipo === 'cafe' && comida.macros && (
        <div className="cafe-macros">
          <div className="macro-pill">
            <span className="macro-val">{comida.macros.kcal}</span>
            <span className="macro-lbl">Kcal</span>
          </div>
          <div className="macro-pill">
            <span className="macro-val">{comida.macros.prot}</span>
            <span className="macro-lbl">Proteína</span>
          </div>
          <div className="macro-pill">
            <span className="macro-val">{comida.macros.grasa}</span>
            <span className="macro-lbl">Grasa</span>
          </div>
          <div className="macro-pill">
            <span className="macro-val">{comida.macros.carbs}</span>
            <span className="macro-lbl">Carbs</span>
          </div>
        </div>
      )}

      {comida.nota && <div className="meal-note">✓ {comida.nota}</div>}

      {tieneReceta && (
        <div className="recipe-btn-wrap">
          <button
            className="recipe-btn"
            onClick={() => onOpenRecipe({ recetaKey, nombreComida: comida.nombre })}
          >
            🍳 Ver opciones de preparación
          </button>
        </div>
      )}
    </div>
  );
}
