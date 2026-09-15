import React from "react";
import { Award, Heart, BookOpenText } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { SupervisorMessage } from "./Supervisor";
import { DEEPEN_REFERENCE_URL } from "@/data/gameData";

const CompleteScreen: React.FC = () => {
  return (
    <div className="p-8 animate-fadeIn text-center">
      <div className="hospital-header rounded-t-lg -mx-8 -mt-8 mb-8">
        <Award className="w-5 h-5" />
        <span className="font-bold">Missão Cumprida</span>
      </div>

      <div className="max-w-lg mx-auto space-y-6">
        <div className="w-20 h-20 rounded-full bg-success/15 flex items-center justify-center mx-auto">
          <Heart className="w-10 h-10 text-success" />
        </div>

        <h2 className="text-2xl font-bold text-foreground">
          Plantão Finalizado com Excelência!
        </h2>

        <p className="text-foreground">
          Você completou todas as fases do treinamento. Avaliou riscos, classificou pacientes 
          pela Escala de Braden e prescreveu tratamentos adequados para Lesões por Pressão.
        </p>

        <div className="hospital-card text-left">
          <h3 className="font-bold text-primary mb-3">O que você aprendeu:</h3>
          <ul className="space-y-2 text-sm text-foreground">
            <li>✅ Identificar fatores de risco para LPP</li>
            <li>✅ Aplicar a metodologia SBAR na avaliação clínica</li>
            <li>✅ Utilizar a Escala de Braden para classificação de risco</li>
            <li>✅ Selecionar produtos adequados para tratamento de feridas</li>
            <li>✅ Implementar ações de prevenção baseadas no acrônimo PREVINA</li>
          </ul>
        </div>

        <SupervisorMessage pose="farewell" className="text-left">
          <p className="font-semibold mb-1">Muito obrigada por jogar!</p>
          <p>
            Foi uma honra acompanhar você neste plantão. Você demonstrou dedicação e cuidado com
            cada paciente — continue levando esse olhar atento para a prevenção de Lesões por
            Pressão na sua prática. Até a próxima!
          </p>
        </SupervisorMessage>

        <p className="text-muted-foreground text-sm italic">
          "A prevenção é sempre o melhor tratamento."
        </p>

        <div className="hospital-card text-left border-l-4 border-l-accent">
          <div className="flex items-center gap-2 mb-3">
            <BookOpenText className="w-5 h-5 text-accent" />
            <h3 className="font-bold text-foreground">Para se aprofundar…</h3>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="bg-white p-3 rounded-lg border border-border shrink-0">
              <QRCodeSVG value={DEEPEN_REFERENCE_URL} size={112} level="M" bgColor="#ffffff" fgColor="#0f172a" />
            </div>
            <p className="text-sm text-foreground">
              Esse conteúdo é um <strong>bônus opcional</strong>: aponte a câmera do seu celular para o
              QR Code acima e acesse as diretrizes e referências atualizadas sobre prevenção e
              tratamento de Lesões por Pressão para continuar estudando o tema.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompleteScreen;
