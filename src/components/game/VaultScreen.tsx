import React, { useMemo } from "react";
import { Lock, Unlock, ArrowLeft, PartyPopper, Eraser } from "lucide-react";
import { SupervisorMessage } from "./Supervisor";
import SuccessBurst from "./SuccessBurst";

interface VaultScreenProps {
  collectedLetters: (string | null)[];
  vaultInput: string;
  vaultSuccess: boolean;
  onInputChange: (val: string) => void;
  onCheck: () => void;
  onBack: () => void;
  onContinuePhase2: () => void;
}

const VaultScreen: React.FC<VaultScreenProps> = ({
  collectedLetters,
  vaultInput,
  vaultSuccess,
  onInputChange,
  onCheck,
  onBack,
  onContinuePhase2,
}) => {
  // Scramble collected letters so they don't reveal the answer
  const scrambledLetters = useMemo(() => {
    const filled = collectedLetters.filter((l): l is string => l !== null);
    // Fisher-Yates shuffle
    const shuffled = [...filled];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const placeLetter = (letter: string) => {
    if (vaultInput.includes(letter) || vaultInput.length >= 7) return;
    onInputChange(vaultInput + letter);
  };

  const removeAt = (slotIndex: number) => {
    if (slotIndex >= vaultInput.length) return;
    onInputChange(vaultInput.slice(0, slotIndex) + vaultInput.slice(slotIndex + 1));
  };

  return (
    <div className="p-8 animate-fadeIn">
      <div className="hospital-header rounded-t-lg -mx-8 -mt-8 mb-8">
        <button onClick={onBack} className="hover:opacity-80">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="font-bold">🔐 Cofre Digital</span>
      </div>

      <div className="max-w-lg mx-auto text-center space-y-8">
        <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
          {vaultSuccess ? (
            <Unlock className="w-12 h-12 text-success" />
          ) : (
            <Lock className="w-12 h-12 text-primary" />
          )}
        </div>

        {!vaultSuccess ? (
          <>
            <div>
              <p className="text-foreground mb-4">
                Você concluiu sua primeira visita aos pacientes e reuniu todas as pistas. Agora, é hora de transformar sua avaliação em cuidado. A supervisora de enfermagem se aproxima e pergunta:
              </p>
            </div>

            <SupervisorMessage pose="explain" className="text-left">
              <p>
                "Enfermeiro(a), você identificou os riscos e as necessidades dos seus pacientes. Qual
                estratégia guiará suas ações para prevenir lesões por pressão ao longo deste plantão?"
              </p>
            </SupervisorMessage>

            <p className="text-foreground">
              Organize as letras que você conquistou e descubra o acrônimo que reúne as principais medidas
              para prevenção de LPP. Clique nas letras embaralhadas abaixo para posicioná-las nos espaços
              corretos e revelar a estratégia que deverá ser implementada durante o plantão.
            </p>

            {/* Answer slots */}
            <div className="flex items-center justify-center gap-2 flex-wrap">
              {Array.from({ length: 7 }).map((_, i) => {
                const filledLetter = vaultInput[i];
                return (
                  <button
                    key={i}
                    onClick={() => filledLetter && removeAt(i)}
                    disabled={!filledLetter}
                    title={filledLetter ? "Clique para remover" : undefined}
                    className={`letter-slot text-xl ${filledLetter ? "letter-slot-filled cursor-pointer" : "letter-slot-empty"}`}
                  >
                    {filledLetter || ""}
                  </button>
                );
              })}
            </div>

            {/* Letter bank */}
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-2">Letras coletadas (embaralhadas) — clique para posicionar:</p>
              <div className="flex items-center justify-center gap-2 flex-wrap">
                {scrambledLetters.map((letter, i) => {
                  const used = vaultInput.includes(letter);
                  return (
                    <button
                      key={i}
                      onClick={() => placeLetter(letter)}
                      disabled={used}
                      className={`letter-slot text-sm w-8 h-9 transition-opacity ${
                        used ? "letter-slot-empty opacity-30 cursor-not-allowed" : "letter-slot-filled hover:scale-105"
                      }`}
                    >
                      {letter}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-center gap-3">
              <button
                onClick={onCheck}
                disabled={vaultInput.length < 7}
                className={`hospital-btn-accent ${vaultInput.length < 7 ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                Enviar Relatório
              </button>
              {vaultInput.length > 0 && (
                <button
                  onClick={() => onInputChange("")}
                  className="flex items-center gap-1.5 px-4 py-3 rounded-lg text-sm font-semibold text-muted-foreground hover:text-foreground border border-border hover:border-primary/40 transition-colors"
                >
                  <Eraser className="w-4 h-4" />
                  Limpar
                </button>
              )}
            </div>

            {vaultInput.length >= 7 && vaultInput !== "PREVINA" && (
              <p className="text-destructive text-sm">Senha incorreta. Tente novamente!</p>
            )}
          </>
        ) : (
          <div className="space-y-6 relative overflow-hidden">
            <SuccessBurst active={vaultSuccess} />
            <PartyPopper className="w-16 h-16 text-accent mx-auto" />
            <h2 className="text-2xl font-bold text-foreground">
              Parabéns!! Processo de enfermagem em andamento!!!
            </h2>
            <SupervisorMessage pose="cheer" className="text-left">
              <p>
                Você demonstrou conhecimento na prevenção de Lesões por Pressão. A palavra{" "}
                <strong className="text-primary">PREVINA</strong> representa as ações essenciais para
                proteger os pacientes. Muito bem, enfermeiro(a)!
              </p>
            </SupervisorMessage>
            <div className="hospital-card text-left space-y-1">
              <p className="text-sm"><strong>P</strong> — Posicionamento de dispositivos</p>
              <p className="text-sm"><strong>R</strong> — Reposicionamento</p>
              <p className="text-sm"><strong>E</strong> — Evitar a umidade</p>
              <p className="text-sm"><strong>V</strong> — Verificar superfície de suporte</p>
              <p className="text-sm"><strong>I</strong> — Inspeção da pele</p>
              <p className="text-sm"><strong>N</strong> — Nutrição</p>
              <p className="text-sm"><strong>A</strong> — Avaliação de risco</p>
            </div>
            <button onClick={onContinuePhase2} className="hospital-btn-primary">
              Continuar para Fase 2
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default VaultScreen;
