# Plan Alimenticio — Menú y Súper

App de React (Vite) para tu menú semanal y lista de súper. Los datos viven en
archivos JSON separados, así que puedes editarlos sin tocar el código.

## Estructura del proyecto

```
plan-alimenticio/
├── src/
│   ├── data/
│   │   ├── menu/
│   │   │   ├── semana1.json      ← EDITA AQUÍ el menú de cada semana
│   │   │   ├── semana2.json
│   │   │   └── semana3.json
│   │   ├── lista/
│   │   │   ├── semana1.json      ← EDITA AQUÍ la lista de súper de cada semana
│   │   │   ├── semana2.json
│   │   │   └── semana3.json
│   │   ├── recetas/
│   │   │   └── semana3.json      ← EDITA AQUÍ las recetas (opcional, por semana)
│   │   └── index.js              ← registro de qué semanas existen
│   ├── components/                ← componentes de React (normalmente no necesitas tocarlos)
│   ├── hooks/
│   ├── App.jsx
│   └── index.css                  ← estilos visuales
├── package.json
└── vite.config.js
```

## Cómo editar el contenido (lo más común)

**Para cambiar un ingrediente, porción o gramaje:** abre el archivo
`src/data/menu/semanaX.json` y busca el día y la comida. Cada item tiene
`name`, `porcion` y `gramos`.

**Para cambiar la lista de súper:** abre `src/data/lista/semanaX.json` y edita
`qty` (cantidad) o `detail` (nota).

**Para agregar una receta:** abre `src/data/recetas/semanaX.json` y agrega un
objeto con `nombre`, `tiempo` y `pasos` (array de strings) dentro de la clave
correspondiente (`huevo_oaxaca_desayuno`, `arrachera_comida`, `pollo_comida`,
`requeson_cena`).

## Cómo agregar una semana nueva (ej. Semana 4)

1. Copia `src/data/menu/semana3.json` → `src/data/menu/semana4.json` y edita
   el contenido.
2. Copia `src/data/lista/semana3.json` → `src/data/lista/semana4.json` y
   edita el contenido.
3. (Opcional) Crea `src/data/recetas/semana4.json` si quieres recetas.
4. Abre `src/data/index.js` y:
   - Importa los archivos nuevos arriba.
   - Agrégalos a los arrays `SEMANAS` y `LISTAS`.
   - Si agregaste recetas, agrega la entrada al objeto `RECETAS_POR_SEMANA`
     (el índice es la posición en el array, empezando en 0 — la semana 4
     sería el índice 3).

No necesitas tocar ningún componente de React para agregar semanas.

## Desarrollo local

Necesitas [Node.js](https://nodejs.org) instalado (versión 18 o superior).

```bash
npm install     # instala dependencias, solo una vez
npm run dev     # levanta el servidor local (verás una URL tipo localhost:5173)
```

Cualquier cambio que hagas en los archivos JSON o componentes se refleja al
instante en el navegador.

## Desplegar a GitHub Pages

Este proyecto ya incluye un flujo de **GitHub Actions** que compila y
despliega automáticamente cada vez que subes cambios a la rama `main`. Solo
necesitas:

1. **Crear el repositorio en GitHub** y subir este proyecto completo (todos
   los archivos y carpetas, incluyendo `.github/`).

2. **Ajustar el `base` en `vite.config.js`** para que coincida con el nombre
   exacto de tu repositorio:
   ```js
   base: '/nombre-de-tu-repo/',
   ```
   Si tu repo se llama `plan-alimenticio`, déjalo como está.

3. **Activar GitHub Pages con "GitHub Actions" como fuente:**
   - Ve a **Settings → Pages** en tu repositorio.
   - En **Build and deployment → Source**, selecciona **"GitHub Actions"**
     (no "Deploy from a branch").

4. **Sube tus cambios a la rama `main`:**
   ```bash
   git init
   git add .
   git commit -m "Primer despliegue"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/TU-REPO.git
   git push -u origin main
   ```

5. Ve a la pestaña **Actions** de tu repo y espera a que el flujo
   "Deploy a GitHub Pages" termine (1-2 minutos). Cuando termine, tu URL
   estará en **Settings → Pages**, algo como:
   `https://tu-usuario.github.io/plan-alimenticio/`

Cada vez que edites un JSON y subas el cambio (`git add . && git commit -m "..." && git push`),
el sitio se actualiza solo — no necesitas volver a compilar manualmente.

### Alternativa: despliegue manual con `gh-pages`

Si prefieres no usar GitHub Actions, también puedes desplegar a mano:

```bash
npm run deploy
```

Esto compila el proyecto y sube la carpeta `dist/` a una rama `gh-pages`.
En ese caso, en **Settings → Pages → Source**, elige **"Deploy from a
branch"** y selecciona la rama `gh-pages`.

## Notas

- La lista de súper marca los productos comprados usando `localStorage` del
  navegador — se guarda por dispositivo/navegador, no en la nube. Si compras
  desde el celular, esos checks solo viven en ese celular.
- El botón "⚖️ Gramos" oculta/muestra los gramajes exactos en el menú.
