import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Search,
  Brain,
  CheckCircle2,
  Sparkles,
  AlertOctagon,
  AlertTriangle,
  AlertCircle,
  ShieldAlert,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { BRADEN_WORDSEARCH_WORDS, BRADEN_RISK_MEMORY_PAIRS } from "@/data/gameData";
import { SupervisorMessage } from "./Supervisor";

// Ilustração (ícone + cor semântica) para cada nível de risco, usada nas duas
// cartas de um mesmo par (pontuação e risco) para reforçar a associação visual.
const RISK_VISUALS: Record<string, { icon: LucideIcon; className: string }> = {
  "Risco Muito Alto": { icon: AlertOctagon, className: "text-destructive" },
  "Risco Alto": { icon: AlertTriangle, className: "text-destructive/70" },
  "Risco Moderado": { icon: AlertCircle, className: "text-accent" },
  "Risco Baixo": { icon: ShieldAlert, className: "text-primary" },
  "Sem Risco": { icon: ShieldCheck, className: "text-success" },
};

interface BradenGamesScreenProps {
  onBack: () => void;
  onContinue: () => void;
}

type Coord = [number, number];

const GRID_SIZE = 12;
const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

interface WordPlacement {
  word: string;
  label: string;
  cells: Coord[];
}

function generateWordSearch(): { grid: string[]; placements: WordPlacement[] } {
  const grid: string[][] = Array.from({ length: GRID_SIZE }, () => Array(GRID_SIZE).fill(""));
  const placements: WordPlacement[] = [];

  for (const entry of BRADEN_WORDSEARCH_WORDS) {
    const word = entry.word;
    let placed = false;

    for (let attempt = 0; attempt < 300 && !placed; attempt++) {
      const horizontal = Math.random() < 0.5;
      const len = word.length;
      if (len > GRID_SIZE) break;

      let row: number, col: number;
      const cells: Coord[] = [];

      if (horizontal) {
        row = Math.floor(Math.random() * GRID_SIZE);
        col = Math.floor(Math.random() * (GRID_SIZE - len + 1));
        for (let i = 0; i < len; i++) cells.push([row, col + i]);
      } else {
        col = Math.floor(Math.random() * GRID_SIZE);
        row = Math.floor(Math.random() * (GRID_SIZE - len + 1));
        for (let i = 0; i < len; i++) cells.push([row + i, col]);
      }

      const conflict = cells.some(([r, c], i) => grid[r][c] && grid[r][c] !== word[i]);
      if (conflict) continue;

      cells.forEach(([r, c], i) => {
        grid[r][c] = word[i];
      });
      placements.push({ word, label: entry.label, cells });
      placed = true;
    }
  }

  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      if (!grid[r][c]) grid[r][c] = ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
    }
  }

  return { grid: grid.map((row) => row.join("")), placements };
}

function cellsBetween(start: Coord, end: Coord): Coord[] | null {
  const [r1, c1] = start;
  const [r2, c2] = end;
  if (r1 === r2) {
    const lo = Math.min(c1, c2);
    const hi = Math.max(c1, c2);
    return Array.from({ length: hi - lo + 1 }, (_, i) => [r1, lo + i] as Coord);
  }
  if (c1 === c2) {
    const lo = Math.min(r1, r2);
    const hi = Math.max(r1, r2);
    return Array.from({ length: hi - lo + 1 }, (_, i) => [lo + i, c1] as Coord);
  }
  return null;
}

function sameCellSet(a: Coord[], b: Coord[]): boolean {
  if (a.length !== b.length) return false;
  const key = (p: Coord) => `${p[0]},${p[1]}`;
  const setB = new Set(b.map(key));
  return a.every((p) => setB.has(key(p)));
}

const WordSearchGame: React.FC = () => {
  const { grid, placements } = useMemo(() => generateWordSearch(), []);
  const [start, setStart] = useState<Coord | null>(null);
  const [selected, setSelected] = useState<Coord[]>([]);
  const [foundWords, setFoundWords] = useState<Set<string>>(new Set());
  const [foundCells, setFoundCells] = useState<Set<string>>(new Set());

  const key = (r: number, c: number) => `${r},${c}`;
  const selectedSet = useMemo(() => new Set(selected.map(([r, c]) => key(r, c))), [selected]);

  const handleCellClick = (r: number, c: number) => {
    if (!start) {
      setStart([r, c]);
      setSelected([[r, c]]);
      return;
    }

    const line = cellsBetween(start, [r, c]);
    if (!line) {
      setStart([r, c]);
      setSelected([[r, c]]);
      return;
    }

    const match = placements.find((p) => !foundWords.has(p.word) && sameCellSet(line, p.cells));
    if (match) {
      setFoundWords((prev) => new Set(prev).add(match.word));
      setFoundCells((prev) => {
        const next = new Set(prev);
        match.cells.forEach(([cr, cc]) => next.add(key(cr, cc)));
        return next;
      });
    }

    setStart(null);
    setSelected([]);
  };

  const allFound = foundWords.size === placements.length;

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Clique na primeira letra e depois na última letra de uma palavra (na horizontal ou na vertical)
        para marcá-la. Encontre as {placements.length} palavras relacionadas às categorias da Escala de Braden.
      </p>

      <div className="flex flex-col lg:flex-row gap-5">
        <div className="mx-auto lg:mx-0 inline-grid gap-0.5 bg-border p-1 rounded-lg" style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))` }}>
          {grid.map((rowStr, r) =>
            rowStr.split("").map((letter, c) => {
              const isSelected = selectedSet.has(key(r, c));
              const isFound = foundCells.has(key(r, c));
              return (
                <button
                  key={key(r, c)}
                  onClick={() => handleCellClick(r, c)}
                  className={`wordsearch-cell ${isFound ? "wordsearch-cell-found" : isSelected ? "wordsearch-cell-selected" : "bg-card"}`}
                >
                  {letter}
                </button>
              );
            })
          )}
        </div>

        <div className="flex-1 min-w-[180px]">
          <p className="text-xs font-semibold text-muted-foreground mb-2">
            Palavras ({foundWords.size}/{placements.length}):
          </p>
          <ul className="space-y-1.5">
            {placements.map((p) => (
              <li
                key={p.word}
                className={`text-sm flex items-center gap-1.5 ${
                  foundWords.has(p.word) ? "text-success font-semibold line-through decoration-2" : "text-foreground"
                }`}
              >
                {foundWords.has(p.word) && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />}
                {p.label}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {allFound && (
        <div className="flex items-center gap-2 text-success font-semibold text-sm">
          <Sparkles className="w-4 h-4" />
          Você encontrou todas as palavras! Muito bem!
        </div>
      )}
    </div>
  );
};

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

interface MemoryCard {
  key: string;
  id: number;
  type: "range" | "risk";
  content: string;
  risk: string;
}

const MemoryGame: React.FC = () => {
  const cards = useMemo<MemoryCard[]>(() => {
    const raw: MemoryCard[] = BRADEN_RISK_MEMORY_PAIRS.flatMap((pair) => [
      { key: `${pair.id}-range`, id: pair.id, type: "range" as const, content: `Pontuação ${pair.range}`, risk: pair.risk },
      { key: `${pair.id}-risk`, id: pair.id, type: "risk" as const, content: pair.risk, risk: pair.risk },
    ]);
    return shuffle(raw);
  }, []);

  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<Set<number>>(new Set());
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);

  useEffect(() => {
    if (flipped.length !== 2) return;
    const [a, b] = flipped;
    if (cards[a].id === cards[b].id) {
      setFeedback("correct");
      setMatched((prev) => new Set(prev).add(cards[a].id));
      const t = setTimeout(() => {
        setFlipped([]);
        setFeedback(null);
      }, 500);
      return () => clearTimeout(t);
    } else {
      setFeedback("wrong");
      const t = setTimeout(() => {
        setFlipped([]);
        setFeedback(null);
      }, 800);
      return () => clearTimeout(t);
    }
  }, [flipped, cards]);

  const handleClick = (idx: number) => {
    if (flipped.length >= 2) return;
    if (flipped.includes(idx)) return;
    if (matched.has(cards[idx].id)) return;
    setFlipped((prev) => [...prev, idx]);
  };

  const allMatched = matched.size === BRADEN_RISK_MEMORY_PAIRS.length;

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Vire duas cartas por vez e associe cada pontuação total da Escala de Braden ao seu risco
        equivalente. Pares ({matched.size}/{BRADEN_RISK_MEMORY_PAIRS.length}).
      </p>

      <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 max-w-xl mx-auto">
        {cards.map((card, idx) => {
          const isFlipped = flipped.includes(idx) || matched.has(card.id);
          const isMatched = matched.has(card.id);
          const visual = RISK_VISUALS[card.risk];
          const RiskIcon = visual?.icon ?? Brain;
          return (
            <div
              key={card.key}
              onClick={() => handleClick(idx)}
              className={`memory-card ${isFlipped ? "memory-card-flipped" : ""} ${isMatched ? "memory-card-matched" : ""}`}
            >
              <div className="memory-card-inner">
                <div className="memory-card-face memory-card-back">
                  <Brain className="w-5 h-5 opacity-80" />
                </div>
                <div className="memory-card-face memory-card-front flex-col gap-1">
                  <RiskIcon className={`w-5 h-5 shrink-0 ${visual?.className ?? ""}`} />
                  <span>{card.content}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="h-5 text-center text-sm font-semibold">
        {feedback === "correct" && <span className="text-success">✅ Par correto!</span>}
        {feedback === "wrong" && <span className="text-destructive">❌ Não é esse par, tente novamente.</span>}
      </div>

      {allMatched && (
        <div className="flex items-center justify-center gap-2 text-success font-semibold text-sm">
          <Sparkles className="w-4 h-4" />
          Você encontrou todos os pares! Muito bem!
        </div>
      )}
    </div>
  );
};

const BradenGamesScreen: React.FC<BradenGamesScreenProps> = ({ onBack, onContinue }) => {
  const [tab, setTab] = useState<"wordsearch" | "memory">("wordsearch");

  return (
    <div className="p-4 md:p-6 animate-fadeIn">
      <div className="hospital-header rounded-t-lg -mx-4 -mt-4 mb-5 md:-mx-6 md:-mt-6 md:mb-6">
        <button onClick={onBack} className="hover:opacity-80">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="font-bold text-sm md:text-base">Jogos — Escala de Braden</span>
      </div>

      <div className="max-w-3xl mx-auto space-y-5">
        <SupervisorMessage pose="cheer" size="sm">
          <p>
            Antes de seguirmos para os curativos, que tal fixar o que aprendemos sobre a Escala de
            Braden com duas atividades rápidas?
          </p>
        </SupervisorMessage>

        <div className="flex gap-2">
          <button
            onClick={() => setTab("wordsearch")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
              tab === "wordsearch" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            <Search className="w-4 h-4" />
            Caça-palavras
          </button>
          <button
            onClick={() => setTab("memory")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
              tab === "memory" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            <Brain className="w-4 h-4" />
            Jogo da Memória
          </button>
        </div>

        <div className="hospital-card">
          {tab === "wordsearch" ? <WordSearchGame /> : <MemoryGame />}
        </div>

        <div className="flex flex-col items-center gap-2 pt-2">
          <p className="text-xs text-muted-foreground">Você pode continuar para a Fase 3 quando quiser.</p>
          <button onClick={onContinue} className="hospital-btn-primary flex items-center gap-2">
            Continuar para Fase 3 — Tratamento
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default BradenGamesScreen;
