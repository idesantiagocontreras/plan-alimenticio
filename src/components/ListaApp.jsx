import { useState } from 'react';
import { LISTAS } from '../data/index.js';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import ListaCategoria from './ListaCategoria.jsx';

export default function ListaApp() {
  const [semanaIdx, setSemanaIdx] = useState(LISTAS.length - 1);
  const [filter, setFilter] = useState('all');

  // Un bucket de "checked" por semana, persistido en localStorage
  const [checkedBySemana, setCheckedBySemana] = useLocalStorage('super_app_checks', {});

  const lista = LISTAS[semanaIdx];
  const checked = checkedBySemana[semanaIdx] || {};

  function setChecked(newChecked) {
    setCheckedBySemana({ ...checkedBySemana, [semanaIdx]: newChecked });
  }

  function toggleItem(id) {
    setChecked({ ...checked, [id]: !checked[id] });
  }

  function clearDone() {
    if (!confirm('¿Eliminar todos los productos ya marcados?')) return;
    const next = { ...checked };
    Object.keys(next).forEach((k) => {
      if (next[k]) delete next[k];
    });
    setChecked(next);
  }

  function resetLista() {
    if (!confirm('¿Reiniciar la lista de esta semana?')) return;
    setChecked({});
  }

  function switchSemana(idx) {
    setSemanaIdx(idx);
    setFilter('all');
  }

  const totalItems = lista.categorias.reduce((a, c) => a + c.items.length, 0);
  const totalChecked = Object.values(checked).filter(Boolean).length;
  const pct = totalItems > 0 ? Math.round((totalChecked / totalItems) * 100) : 0;

  const totalPending = lista.categorias.reduce(
    (acc, cat) => acc + cat.items.filter((i) => !checked[i.id]).length,
    0
  );

  const isPend = filter === 'pendientes';
  const catsToShow =
    filter === 'all' || isPend
      ? lista.categorias
      : lista.categorias.filter((c) => c.id === filter);

  const anyVisible = catsToShow.some((cat) => {
    const visible = isPend ? cat.items.filter((i) => !checked[i.id]) : cat.items;
    return visible.length > 0;
  });

  return (
    <div className="lista-wrap">
      <div className="lista-header">
        <div className="lista-header-top">
          <div className="lista-icon">🛒</div>
          <div>
            <div className="lista-title">Lista de Súper</div>
            <div className="lista-sub">1,900 KCAL · GDL</div>
          </div>
        </div>

        <div className="lista-week-nav">
          {LISTAS.map((l, idx) => (
            <button
              key={l.semana}
              className={'lista-week-btn' + (idx === semanaIdx ? ' active' : '')}
              onClick={() => switchSemana(idx)}
            >
              SEMANA {l.semana}
            </button>
          ))}
        </div>

        <div className="lista-progress-label">
          <span>{totalChecked} de {totalItems} productos</span>
          <span>{pct}%</span>
        </div>
        <div className="lista-progress-bar-bg">
          <div className="lista-progress-bar-fill" style={{ width: pct + '%' }}></div>
        </div>
      </div>

      <div className="lista-toolbar">
        <button
          className={'lf-btn' + (filter === 'all' ? ' active' : '')}
          onClick={() => setFilter('all')}
        >
          Todos
        </button>
        <button
          className={'lf-btn lf-btn-pend' + (filter === 'pendientes' ? ' active' : '')}
          onClick={() => setFilter('pendientes')}
        >
          ⚡ Pendientes
          {totalPending > 0 && <span className="lf-pend-badge">{totalPending}</span>}
        </button>
        {lista.categorias.map((cat) => (
          <button
            key={cat.id}
            className={'lf-btn' + (filter === cat.id ? ' active' : '')}
            onClick={() => setFilter(cat.id)}
          >
            {cat.emoji} {cat.label}
          </button>
        ))}
        <button className="lf-btn-clear" onClick={clearDone}>
          Borrar ✓
        </button>
      </div>

      <main className="lista-main">
        {catsToShow.map((cat) => (
          <ListaCategoria
            key={cat.id}
            cat={cat}
            checked={checked}
            isPend={isPend}
            onToggle={toggleItem}
          />
        ))}

        <div className={'lista-empty' + (!anyVisible ? ' show' : '')}>
          <div className="lista-empty-icon">✅</div>
          <div>¡Todo comprado en esta categoría!</div>
        </div>
      </main>

      <button className="lista-fab" onClick={resetLista}>
        ↺ Reiniciar lista
      </button>
    </div>
  );
}
