import { RECETAS_POR_SEMANA } from '../data/index.js';

export default function RecipeModal({ state, semanaIdx, onClose }) {
  const isOpen = !!state;
  const recetasSemana = RECETAS_POR_SEMANA[semanaIdx];
  const opciones = isOpen && recetasSemana ? recetasSemana[state.recetaKey] : null;

  return (
    <div
      className={'recipe-modal-overlay' + (isOpen ? ' open' : '')}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="recipe-modal">
        <div className="recipe-modal-header">
          <span className="recipe-modal-title">
            {isOpen ? `Opciones para ${state.nombreComida}` : 'Recetas'}
          </span>
          <button className="recipe-modal-close" onClick={onClose}>✕</button>
        </div>
        <div>
          {opciones &&
            opciones.map((receta, i) => (
              <div className="recipe-option" key={i}>
                <div className="recipe-option-header">
                  <span className="recipe-option-name">{receta.nombre}</span>
                  <span className="recipe-option-time">⏱ {receta.tiempo}</span>
                </div>
                <ol className="recipe-steps">
                  {receta.pasos.map((paso, j) => (
                    <li key={j}>{paso}</li>
                  ))}
                </ol>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
