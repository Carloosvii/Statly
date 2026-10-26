export type TeamGroup = "Nones" | "Pares";

export type Team = {
  id: string;
  abbr: string;
  name: string;
  school: string;
  group: TeamGroup;
  /** Color de fondo de la insignia (sin logos oficiales). */
  color: string;
  /** Color del texto sobre `color`; debe cumplir contraste 4.5:1. */
  onColor: string;
};

// Liga Mayor ONEFA 2026 — Conferencia 14 Grandes.
// Pendiente: confirmar grupos y colores contra la lista oficial de ONEFA.
export const TEAMS: Team[] = [
  { id: "tig", abbr: "TIG", name: "Auténticos Tigres", school: "UANL", group: "Nones", color: "#0B2A5B", onColor: "#F2B705" },
  { id: "ccm", abbr: "CCM", name: "Borregos CCM", school: "Tec de Monterrey", group: "Nones", color: "#1A3E8C", onColor: "#FFFFFF" },
  { id: "gdl", abbr: "GDL", name: "Borregos Guadalajara", school: "Tec de Monterrey", group: "Nones", color: "#1A3E8C", onColor: "#FFFFFF" },
  { id: "cem", abbr: "CEM", name: "Borregos CEM", school: "Tec de Monterrey", group: "Nones", color: "#1A3E8C", onColor: "#FFFFFF" },
  { id: "uvm", abbr: "UVM", name: "Linces UVM", school: "Universidad del Valle de México", group: "Nones", color: "#B5121B", onColor: "#FFFFFF" },
  { id: "anm", abbr: "ANÁ", name: "Leones Anáhuac Norte", school: "Universidad Anáhuac México", group: "Nones", color: "#B83F00", onColor: "#FFFFFF" },
  { id: "cet", abbr: "CET", name: "Zorros CETYS", school: "CETYS Universidad", group: "Nones", color: "#003A70", onColor: "#FFD100" },
  { id: "mty", abbr: "MTY", name: "Borregos Monterrey", school: "Tec de Monterrey", group: "Pares", color: "#1A3E8C", onColor: "#FFFFFF" },
  { id: "pue", abbr: "PUE", name: "Borregos Puebla", school: "Tec de Monterrey", group: "Pares", color: "#1A3E8C", onColor: "#FFFFFF" },
  { id: "udl", abbr: "UDL", name: "Aztecas UDLAP", school: "Universidad de las Américas Puebla", group: "Pares", color: "#1F5B3A", onColor: "#FFFFFF" },
  { id: "agb", abbr: "ÁGB", name: "Águilas Blancas", school: "Instituto Politécnico Nacional", group: "Pares", color: "#7A1F35", onColor: "#FFFFFF" },
  { id: "bur", abbr: "BUR", name: "Burros Blancos", school: "Instituto Politécnico Nacional", group: "Pares", color: "#7A1F35", onColor: "#FFFFFF" },
  { id: "pcu", abbr: "CU", name: "Pumas CU", school: "UNAM", group: "Pares", color: "#0B2A5B", onColor: "#C9A227" },
  { id: "anc", abbr: "ANC", name: "Leones Anáhuac Cancún", school: "Universidad Anáhuac Cancún", group: "Pares", color: "#B83F00", onColor: "#FFFFFF" },
];

const TEAMS_BY_ID = new Map(TEAMS.map((team) => [team.id, team]));

export function getTeam(id: string): Team {
  const team = TEAMS_BY_ID.get(id);
  if (!team) throw new Error(`Equipo desconocido: ${id}`);
  return team;
}
