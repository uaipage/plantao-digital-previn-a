import React from "react";

interface TreatmentCartProps {
  className?: string;
}

/**
 * Ilustração simples (SVG) do carrinho de curativos, usada na introdução
 * da Fase 3 ao lado da Supervisora de Enfermagem.
 */
const TreatmentCart: React.FC<TreatmentCartProps> = ({ className = "" }) => {
  return (
    <svg viewBox="0 0 140 140" className={className} role="img" aria-label="Carrinho de curativos">
      {/* Rodas */}
      <circle cx="38" cy="122" r="10" fill="hsl(var(--foreground))" opacity="0.75" />
      <circle cx="102" cy="122" r="10" fill="hsl(var(--foreground))" opacity="0.75" />
      <circle cx="38" cy="122" r="3.5" fill="hsl(var(--card))" />
      <circle cx="102" cy="122" r="3.5" fill="hsl(var(--card))" />

      {/* Estrutura do carrinho */}
      <rect x="24" y="108" width="92" height="10" rx="2" fill="hsl(var(--primary))" />
      <rect x="30" y="76" width="80" height="30" rx="3" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="2" />
      <rect x="30" y="76" width="80" height="8" fill="hsl(var(--accent))" opacity="0.5" />
      <rect x="34" y="44" width="72" height="30" rx="3" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="2" />
      <rect x="34" y="44" width="72" height="8" fill="hsl(var(--primary))" opacity="0.35" />

      {/* Alça */}
      <path d="M26 44 L26 24 Q26 16 34 16 L60 16" fill="none" stroke="hsl(var(--primary))" strokeWidth="6" strokeLinecap="round" />

      {/* Cruz de identificação */}
      <rect x="88" y="52" width="18" height="6" rx="1.5" fill="hsl(var(--destructive))" />
      <rect x="94" y="46" width="6" height="18" rx="1.5" fill="hsl(var(--destructive))" />

      {/* Itens sobre o carrinho (gazes/frascos) */}
      <rect x="40" y="52" width="10" height="14" rx="2" fill="hsl(var(--muted-foreground))" opacity="0.5" />
      <rect x="54" y="50" width="8" height="16" rx="2" fill="hsl(var(--accent))" opacity="0.6" />
      <rect x="66" y="54" width="10" height="12" rx="2" fill="hsl(var(--primary))" opacity="0.5" />

      {/* Gavetas */}
      <rect x="40" y="84" width="60" height="8" rx="1.5" fill="hsl(var(--border))" />
      <rect x="40" y="96" width="60" height="8" rx="1.5" fill="hsl(var(--border))" />
      <circle cx="70" cy="88" r="1.6" fill="hsl(var(--muted-foreground))" />
      <circle cx="70" cy="100" r="1.6" fill="hsl(var(--muted-foreground))" />
    </svg>
  );
};

export default TreatmentCart;
