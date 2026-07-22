// ════════════════════════════════════════════════════════════════
// 📌 ÍNDICE DE DATOS — aquí se registran todas las semanas
//
// Para agregar una semana nueva (ej. Semana 4):
// 1. Crea src/data/menu/semana4.json   (copia la estructura de semana3.json)
// 2. Crea src/data/lista/semana4.json  (copia la estructura de semana3.json)
// 3. (Opcional) Crea src/data/recetas/semana4.json si quieres recetas
// 4. Importa los 2-3 archivos aquí abajo y agrégalos a los arrays
// ════════════════════════════════════════════════════════════════

import menu1 from './menu/semana1.json';
import menu2 from './menu/semana2.json';
import menu3 from './menu/semana3.json';

import lista1 from './lista/semana1.json';
import lista2 from './lista/semana2.json';
import lista3 from './lista/semana3.json';

import recetas3 from './recetas/semana3.json';

// Menús de cada semana, en orden cronológico
export const SEMANAS = [menu1, menu2, menu3];

// Listas de súper de cada semana, en el mismo orden
export const LISTAS = [lista1, lista2, lista3];

// Mapeo semana (índice, 0-based) -> objeto de recetas.
// Semanas sin recetas simplemente se omiten de este objeto.
export const RECETAS_POR_SEMANA = {
  2: recetas3, // semana 3 (índice 2) tiene recetas
};

export const PROT_COLORS = {
  tuna: { bg: 'rgba(46,95,138,0.18)', border: '#2E5F8A', dot: '#5A9AC5', text: '#5A9AC5' },
  bistec: { bg: 'rgba(122,61,46,0.18)', border: '#7A3D2E', dot: '#C5745A', text: '#C5745A' },
  green: { bg: 'rgba(61,122,95,0.18)', border: '#3D7A5F', dot: '#5CAD8A', text: '#5CAD8A' },
  huevo: { bg: 'rgba(184,146,58,0.18)', border: '#B8923A', dot: '#E0C26A', text: '#E0C26A' },
};
