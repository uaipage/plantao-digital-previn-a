import React, { useEffect, useMemo } from "react";
import { useSuccessSound } from "@/hooks/useSuccessSound";

interface SuccessBurstProps {
  /** Toca o som/anima somente quando true. Deve ser controlado pelo componente pai. */
  active: boolean;
}

const COLORS = [
  "hsl(var(--primary))",
  "hsl(var(--accent))",
  "hsl(var(--success))",
  "hsl(var(--destructive))",
];

/**
 * Pequeno efeito de confete + som sintetizado, exibido sempre que o
 * jogador acerta uma resposta. Não interfere na lógica de pontuação —
 * é puramente decorativo/feedback.
 */
const SuccessBurst: React.FC<SuccessBurstProps> = ({ active }) => {
  const { playSuccess } = useSuccessSound();

  useEffect(() => {
    if (active) playSuccess();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  const pieces = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        id: i,
        left: `${Math.round((i / 16) * 100 + (i % 2 === 0 ? -3 : 3))}%`,
        delay: `${(i % 8) * 0.05}s`,
        color: COLORS[i % COLORS.length],
        rotate: i % 2 === 0 ? "-30deg" : "20deg",
      })),
    []
  );

  if (!active) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="confetti-piece"
          style={{
            left: p.left,
            backgroundColor: p.color,
            animationDelay: p.delay,
            transform: `rotate(${p.rotate})`,
          }}
        />
      ))}
    </div>
  );
};

export default SuccessBurst;
