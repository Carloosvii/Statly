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

## Estructura

- `app/` — layout, estilos globales y la página de inicio
- `components/` — secciones del home (cada una con su `.module.css`)
- `lib/teams.ts` — los 14 equipos (iniciales y colores, sin logos oficiales)
- `lib/demo-data.ts` — líderes, partidos de la semana y ranking de picks de ejemplo
- `public/images/` — fotos del home
