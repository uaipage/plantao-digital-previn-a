import React from "react";

export type SupervisorPose = "greet" | "explain" | "cheer" | "farewell";

interface SupervisorProps {
  pose?: SupervisorPose;
  className?: string;
}

/**
 * Supervisora de Enfermagem — personagem narradora recorrente do jogo.
 * Ilustração 100% em SVG (sem dependência de assets externos), com uma
 * pequena animação de "respiração" contínua e um aceno de mão nas poses
 * de saudação/despedida/comemoração.
 */
export const Supervisor: React.FC<SupervisorProps> = ({ pose = "explain", className = "" }) => {
  const waving = pose === "greet" || pose === "farewell" || pose === "cheer";

  return (
    <svg
      viewBox="0 0 120 140"
      className={`supervisor-bob ${className}`}
      role="img"
      aria-label="Supervisora de Enfermagem"
    >
      {/* Corpo / jaleco */}
      <path d="M20 139 C20 100 34 82 60 82 C86 82 100 100 100 139 Z" fill="hsl(var(--primary))" />

      {/* Gola */}
      <path d="M48 86 L60 101 L72 86 L66 82 L54 82 Z" fill="hsl(var(--primary-foreground))" opacity="0.85" />

      {/* Crachá */}
      <rect x="70" y="99" width="14" height="18" rx="2" fill="hsl(var(--card))" stroke="hsl(var(--border))" />
      <rect x="73" y="103" width="8" height="2" fill="hsl(var(--accent))" />
      <rect x="73" y="107" width="8" height="2" fill="hsl(var(--muted-foreground))" opacity="0.5" />

      {/* Estetoscópio */}
      <path
        d="M40 84 C36 96 36 108 46 112"
        fill="none"
        stroke="hsl(var(--foreground))"
        strokeOpacity="0.3"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="46" cy="114" r="4" fill="hsl(var(--foreground))" fillOpacity="0.3" />

      {/* Pescoço */}
      <rect x="52" y="70" width="16" height="16" rx="6" fill="#E8B08C" />

      {/* Cabeça */}
      <circle cx="60" cy="52" r="26" fill="#F0C4A0" />

      {/* Cabelo */}
      <path
        d="M34 46 C32 24 48 12 60 12 C74 12 88 24 86 46 C82 36 72 30 60 30 C48 30 38 36 34 46 Z"
        fill="#6B4226"
      />

      {/* Touca */}
      <path
        d="M36 30 C40 18 50 11 60 11 C70 11 80 18 84 30 C74 24 46 24 36 30 Z"
        fill="hsl(var(--card))"
        stroke="hsl(var(--border))"
        strokeWidth="1"
      />
      <rect x="56" y="15" width="8" height="3" fill="hsl(var(--destructive))" />
      <rect x="58.5" y="12.5" width="3" height="8" fill="hsl(var(--destructive))" />

      {/* Rosto */}
      <circle cx="51" cy="54" r="2.4" fill="hsl(var(--foreground))" />
      <circle cx="69" cy="54" r="2.4" fill="hsl(var(--foreground))" />
      <circle cx="46" cy="60" r="4" fill="hsl(var(--accent))" opacity="0.25" />
      <circle cx="74" cy="60" r="4" fill="hsl(var(--accent))" opacity="0.25" />
      <path d="M50 64 Q60 73 70 64" fill="none" stroke="hsl(var(--foreground))" strokeWidth="2.2" strokeLinecap="round" />

      {/* Braço aceno */}
      <g className={waving ? "supervisor-wave-hand" : ""}>
        <path
          d="M92 101 C104 93 112 79 108 67"
          fill="none"
          stroke="#F0C4A0"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <circle cx="108" cy="65" r="7" fill="#F0C4A0" />
      </g>
    </svg>
  );
};

interface SupervisorMessageProps {
  pose?: SupervisorPose;
  align?: "left" | "right";
  size?: "sm" | "md" | "lg";
  className?: string;
  children: React.ReactNode;
}

/**
 * Supervisora + balão de fala, pronta para ser usada em qualquer tela.
 */
export const SupervisorMessage: React.FC<SupervisorMessageProps> = ({
  pose = "explain",
  align = "left",
  size = "md",
  className = "",
  children,
}) => {
  const sizeClass = size === "sm" ? "w-14 h-16" : size === "lg" ? "w-28 h-32" : "w-20 h-24";

  return (
    <div className={`flex items-end gap-3 ${align === "right" ? "flex-row-reverse" : ""} ${className}`}>
      <Supervisor pose={pose} className={`${sizeClass} shrink-0 drop-shadow-md`} />
      <div className={`speech-bubble ${align === "right" ? "speech-bubble-right" : "speech-bubble-left"}`}>
        {children}
      </div>
    </div>
  );
};

export default Supervisor;
