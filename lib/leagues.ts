// Ligas de picks de EJEMPLO. Las populares son fijas; las que crea el usuario
// viven en su navegador (lib/picks-store.ts) hasta que exista el backend.

export type League = {
  id: string;
  name: string;
  description: string;
  visibility: "publica" | "privada";
  code: string;
  members: number;
  /** Rivales de ejemplo con sus puntos acumulados, para la tabla de posiciones. */
  rivals: { name: string; points: number }[];
  createdByMe?: boolean;
};

export const POPULAR_LEAGUES: League[] = [
  {
    id: "liga-mayor-mx",
    name: "Liga Mayor MX",
    description: "La liga abierta de toda la comunidad Statly.",
    visibility: "publica",
    code: "LMMX26",
    members: 1284,
    rivals: [
      { name: "ElPicksero", points: 41 },
      { name: "Azul y Oro", points: 39 },
      { name: "Burro Power", points: 37 },
      { name: "Coach Ruiz", points: 35 },
      { name: "Tigre Norte", points: 33 },
    ],
  },
  {
    id: "goya-picks",
    name: "Goya Picks",
    description: "Para la afición auriazul.",
    visibility: "publica",
    code: "GOYA26",
    members: 412,
    rivals: [
      { name: "Pumita 94", points: 38 },
      { name: "CU de Corazón", points: 36 },
      { name: "Olímpico Fan", points: 31 },
    ],
  },
  {
    id: "orgullo-politecnico",
    name: "Orgullo Politécnico",
    description: "Águilas y Burros: aquí se demuestra quién sabe más.",
    visibility: "publica",
    code: "IPN26",
    members: 356,
    rivals: [
      { name: "Huélum", points: 40 },
      { name: "Guinda y Blanco", points: 34 },
      { name: "Zacatenco", points: 30 },
    ],
  },
  {
    id: "clasicos-del-norte",
    name: "Clásicos del Norte",
    description: "Tigres, Borregos y CETYS en una sola liga.",
    visibility: "publica",
    code: "NORTE26",
    members: 287,
    rivals: [
      { name: "Auténtico", points: 37 },
      { name: "Borrego MTY", points: 35 },
      { name: "Zorro BC", points: 29 },
    ],
  },
];
