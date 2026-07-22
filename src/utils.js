// Determina la clave de receta según tipo de comida + nombre de la proteína principal
export function getRecipeKey(comida) {
  if (!comida.items || comida.items.length === 0) return null;
  const primerIngrediente = comida.items[0].name.toLowerCase();
  const tipo = comida.tipo;
  if (tipo === 'desayuno' && primerIngrediente.includes('huevo')) return 'huevo_oaxaca_desayuno';
  if (tipo === 'comida' && primerIngrediente.includes('arrachera')) return 'arrachera_comida';
  if (tipo === 'comida' && primerIngrediente.includes('pollo')) return 'pollo_comida';
  if (tipo === 'cena' && primerIngrediente.includes('requesón')) return 'requeson_cena';
  return null;
}

const KEY_MAP = ['dom', 'lun', 'mar', 'mie', 'jue', 'vie', 'sab'];

export function getTodayKey() {
  return KEY_MAP[new Date().getDay()];
}
