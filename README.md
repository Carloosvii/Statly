# Statly

Estadísticas por jugador, resultados y picks entre amigos para la Liga Mayor ONEFA (Conferencia 14 Grandes).

Demo web en Next.js (App Router + TypeScript + CSS Modules). Los datos del home son de ejemplo (`lib/demo-data.ts`); el backend con Supabase llega en la siguiente fase.

## Correr en local

Requiere Node.js 20 o superior.

```bash
npm install
npm run dev
```

Abre http://localhost:3000.

## Despliegue

El sitio se publica en GitHub Pages: https://carloosvii.github.io/Statly/

Cada push a `main` corre `.github/workflows/deploy.yml`, que compila el sitio como estático (`output: "export"`) con la ruta base `/Statly` y lo publica. Como es estático, las ligas de picks se guardan en el navegador de cada persona hasta conectar el backend.

## Estructura

- `app/` — layout, estilos globales y la página de inicio
- `components/` — secciones del home (cada una con su `.module.css`)
- `lib/teams.ts` — los 14 equipos (iniciales y colores, sin logos oficiales)
- `lib/demo-data.ts` — líderes, partidos de la semana y ranking de picks de ejemplo
- `public/images/` — fotos del home
