import { useState } from 'react';

export default function ListaCategoria({ cat, checked, isPend, onToggle }) {
  const [open, setOpen] = useState(true);

  const visible = isPend ? cat.items.filter((i) => !checked[i.id]) : cat.items;
  if (isPend && visible.length === 0) return null;

  const total = cat.items.length;
  const done = cat.items.filter((i) => checked[i.id]).length;
  const allDone = done === total;
  const countLabel = isPend
    ? `${visible.length} faltante${visible.length !== 1 ? 's' : ''}`
    : `${allDone ? '✓ ' : ''}${done}/${total}`;

  return (
    <div className={'lcat' + (cat.clase ? ' ' + cat.clase : '')}>
      <div className="lcat-header" onClick={() => setOpen((o) => !o)}>
        <span className="lcat-emoji">{cat.emoji}</span>
        <span className="lcat-name">{cat.label}</span>
        <span className={'lcat-count' + (allDone && !isPend ? ' all-done' : '')}>
          {countLabel}
        </span>
        <span className="lcat-chevron">▼</span>
      </div>
      <div className="lcat-items" style={{ display: open ? 'block' : 'none' }}>
        {visible.map((item) => (
          <div
            className={'litem' + (checked[item.id] ? ' done' : '')}
            key={item.id}
            onClick={() => onToggle(item.id)}
          >
            <div className="lcb-wrap">
              <span className="lcb-check">✓</span>
            </div>
            <div className="litem-info">
              <div className="litem-name">{item.name}</div>
              <div className="litem-detail">{item.detail}</div>
            </div>
            <div className="litem-qty">{item.qty}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
