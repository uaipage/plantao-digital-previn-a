import { useCallback, useRef } from "react";

/**
 * Toca um breve efeito sonoro de "acerto" sintetizado via Web Audio API,
 * sem depender de nenhum arquivo de áudio externo.
 */
export function useSuccessSound() {
  const ctxRef = useRef<AudioContext | null>(null);

  const playSuccess = useCallback(() => {
    try {
      const AudioContextClass =
        window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextClass) return;

      if (!ctxRef.current) {
        ctxRef.current = new AudioContextClass();
      }
      const ctx = ctxRef.current;
      if (ctx.state === "suspended") {
        void ctx.resume();
      }

      const notes = [523.25, 659.25, 783.99]; // Dó - Mi - Sol (acorde maior ascendente)
      const now = ctx.currentTime;

      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;

        const start = now + i * 0.09;
        const end = start + 0.28;

        gain.gain.setValueAtTime(0, start);
        gain.gain.linearRampToValueAtTime(0.18, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, end);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(start);
        osc.stop(end + 0.02);
      });
    } catch {
      // Ambiente sem suporte a Web Audio API — falha silenciosamente.
    }
  }, []);

  return { playSuccess };
}
