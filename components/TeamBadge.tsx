import type { CSSProperties } from "react";
import type { Team } from "@/lib/teams";
import ui from "./ui.module.css";

type Props = {
  team: Team;
  size?: number;
  className?: string;
  style?: CSSProperties;
};

/** Insignia con iniciales y colores del equipo. No usa logos oficiales. */
export function TeamBadge({ team, size = 40, className, style }: Props) {
  return (
    <span
      aria-hidden="true"
      className={className ? `${ui.badge} ${className}` : ui.badge}
      style={{
        width: size,
        height: size,
        fontSize: Math.round(size * 0.3),
        background: team.color,
        color: team.onColor,
        ...style,
      }}
    >
      {team.abbr}
    </span>
  );
}
