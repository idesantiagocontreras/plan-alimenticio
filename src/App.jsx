import { useState } from 'react';
import MenuApp from './components/MenuApp.jsx';
import ListaApp from './components/ListaApp.jsx';

export default function App() {
  const [tab, setTab] = useState('menu');

  return (
    <>
      <div className="app-tabs">
        <button
          className={'app-tab' + (tab === 'menu' ? ' active' : '')}
          onClick={() => setTab('menu')}
        >
          <span className="tab-icon">📅</span> Menú
        </button>
        <button
          className={'app-tab' + (tab === 'lista' ? ' active' : '')}
          onClick={() => setTab('lista')}
        >
          <span className="tab-icon">🛒</span> Lista de Súper
        </button>
      </div>

      <div className={'app-view' + (tab === 'menu' ? ' active' : '')}>
        <MenuApp />
      </div>

      <div className={'app-view' + (tab === 'lista' ? ' active' : '')}>
        <ListaApp />
      </div>
    </>
  );
}
