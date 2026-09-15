import React from "react";
import { PatientCase, TREATMENT_PRODUCTS, TREATMENT_CLEANING_NOTE } from "@/data/gameData";
import { ArrowLeft, CheckCircle2, ShoppingCart, XCircle, RotateCcw, SprayCan } from "lucide-react";
import SuccessBurst from "./SuccessBurst";

import imgAGE from "@/assets/tratamentos/AGE.png";
import imgAlginatoDeCálcio from "@/assets/tratamentos/Alginato_de_calcio.png";
import imgAlginatoDeCálcioComPrata from "@/assets/tratamentos/Alginatocomprata.png";
import imgCarvaoAtivado from "@/assets/tratamentos/Carvao_ativado.png";
import imgCarvaoComPrata from "@/assets/tratamentos/Carvao_com_prata.png";
import imgColagenase from "@/assets/tratamentos/Colagenase.png";
import imgCoxim from "@/assets/tratamentos/Coxim.png";
import imgFilmeTransparente from "@/assets/tratamentos/Curativo_transparente.png";
import imgGaze from "@/assets/tratamentos/Gaze.png";
import imgHidrocoloide from "@/assets/tratamentos/Hidrocoloide.png";
import imgHidrofibra from "@/assets/tratamentos/Hidrofibra.png";
import imgHidrogel from "@/assets/tratamentos/Hidrogel.png";
import imgOxidoDeZinco from "@/assets/tratamentos/oxido_de_zinco.png";
import imgCremeBarreira from "@/assets/tratamentos/creme_barreira.png";
import imgPapaina10 from "@/assets/tratamentos/Papaina10.png";
import imgPapaina2 from "@/assets/tratamentos/Papaina2.png";
import imgSulfadiazinaDePrata from "@/assets/tratamentos/Sulfadiazina_de_prata.png";
import imgSolucaoPolimerica from "@/assets/tratamentos/solucao_polimerica.png";
import imgJoaquim from "@/assets/pacientes/Joaquim.jpg";
import imgLucinda from "@/assets/pacientes/Lucinda.png";
import imgOtavio from "@/assets/pacientes/Otavio.png";
import imgManoel from "@/assets/pacientes/Manoel.png";
import imgAntonia from "@/assets/pacientes/Antonia.png";

const PATIENT_IMAGES: Record<number, string> = {
  201: imgJoaquim,
  202: imgLucinda,
  203: imgOtavio,
  204: imgManoel,
  205: imgAntonia,
};

const PRODUCT_IMAGES: Record<string, string> = {
  "AGE (Ácidos Graxos Essenciais)": imgAGE,
  "Alginato de Cálcio": imgAlginatoDeCálcio,
  "Alginato de Cálcio com Prata": imgAlginatoDeCálcioComPrata,
  "Carvão Ativado": imgCarvaoAtivado,
  "Carvão Ativado com Prata": imgCarvaoComPrata,
  "Colagenase": imgColagenase,
  "Coxim": imgCoxim,
  "Creme Barreira": imgCremeBarreira,
  "Filme Transparente": imgFilmeTransparente,
  "Solucão Polimérica": imgSolucaoPolimerica,
  "Gaze": imgGaze,
  "Hidrocolóide": imgHidrocoloide,
  "Hidrofibra": imgHidrofibra,
  "Hidrogel": imgHidrogel,
  "Óxido de Zinco": imgOxidoDeZinco,
  "Papaína 2%": imgPapaina2,
  "Papaína 10%": imgPapaina10,
  "Sulfadiazina de Prata": imgSulfadiazinaDePrata,
};

interface TreatmentScreenProps {
  patient: PatientCase;
  selectedProducts: string[];
  isCompleted: boolean;
  showFeedback: boolean;
  isCorrect: boolean;
  lockedProducts: Set<string>;
  onToggleProduct: (product: string) => void;
  onConfirm: () => void;
  onRetry: () => void;
  onBack: () => void;
}

const TreatmentScreen: React.FC<TreatmentScreenProps> = ({
  patient,
  selectedProducts,
  isCompleted,
  showFeedback,
  isCorrect,
  lockedProducts,
  onToggleProduct,
  onConfirm,
  onRetry,
  onBack,
}) => {
  return (
    <div className="p-6 animate-fadeIn">
      <div className="hospital-header rounded-t-lg -mx-6 -mt-6 mb-6">
        <button onClick={onBack} className="hover:opacity-80">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="font-bold">Carrinho de Curativos — {patient.name}</span>
        <ShoppingCart className="w-5 h-5 ml-auto" />
      </div>

      <div className="max-w-5xl mx-auto space-y-5">
        <div className="hospital-card">
          <h3 className="font-bold text-lg text-foreground">{patient.name}, {patient.age} anos</h3>
          <p className="text-sm text-muted-foreground mt-2">{patient.lesionDescription}</p>
          {patient.treatmentQuestion && (
            <p className="text-sm font-semibold text-foreground mt-3">{patient.treatmentQuestion}</p>
          )}
        </div>

        <div className="hospital-card border-l-4 border-l-accent flex items-start gap-3 bg-accent/5">
          <SprayCan className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
          <p className="text-sm text-foreground">{TREATMENT_CLEANING_NOTE}</p>
        </div>

        <div className="flex gap-5 items-start">
          <div className="flex-1">
            <h4 className="font-semibold text-foreground mb-3">
              Selecione os produtos adequados para o tratamento:
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {(patient.productOptions && patient.productOptions.length > 0 ? patient.productOptions : TREATMENT_PRODUCTS).map(product => {
              const isLocked = lockedProducts.has(product);
              const selected = selectedProducts.includes(product) || isLocked;
              const isCorrectProduct = patient.correctTreatments.includes(product);
              const image = PRODUCT_IMAGES[product];
              const showImmediateCorrect = !showFeedback && selected && isCorrectProduct;

              let chipClass = "product-chip flex flex-col items-center gap-2 p-3 h-auto";
              if (isLocked) {
                // Já confirmado como correto em uma tentativa anterior: permanece verde e travado
                chipClass = "product-chip product-chip-selected flex flex-col items-center gap-2 p-3 h-auto cursor-not-allowed";
              } else if (showImmediateCorrect) {
                // Feedback imediato: ao clicar em um item correto, ele já fica verde.
                chipClass = "product-chip product-chip-selected flex flex-col items-center gap-2 p-3 h-auto";
              } else if (showFeedback && isCorrect) {
                // Only reveal correct answers when the user got it right
                if (isCorrectProduct) chipClass = "product-chip product-chip-selected flex flex-col items-center gap-2 p-3 h-auto";
                else if (selected) chipClass = "product-chip border-destructive/50 bg-destructive/5 flex flex-col items-center gap-2 p-3 h-auto";
              } else if (showFeedback && !isCorrect && selected) {
                chipClass = "product-chip border-destructive/50 bg-destructive/5 flex flex-col items-center gap-2 p-3 h-auto";
              } else if (selected) {
                chipClass = "product-chip product-chip-selected flex flex-col items-center gap-2 p-3 h-auto";
              }

              return (
                <button
                  key={product}
                  onClick={() => !isCompleted && !isLocked && onToggleProduct(product)}
                  disabled={isLocked}
                  className={chipClass}
                >
                  {image && (
                    <img
                      src={image}
                      alt={product}
                      className="w-16 h-16 object-contain rounded"
                    />
                  )}
                  <span className="text-xs text-center leading-tight">{product}</span>
                  {(isLocked || showImmediateCorrect) && (
                    <span className="inline-flex items-center gap-1 text-success text-[10px] font-medium">
                      <CheckCircle2 className="w-3 h-3" /> Acertou
                    </span>
                  )}
                </button>
              );
            })}
            </div>
          </div>

          {PATIENT_IMAGES[patient.id] && (
            <div className="hospital-card p-2 flex-shrink-0 self-start sticky top-4">
              <img
                src={PATIENT_IMAGES[patient.id]}
                alt={patient.name}
                className="w-72 h-72 rounded-lg object-cover"
                style={patient.id === 204 ? { objectPosition: "25% 55%" } : undefined}
              />
            </div>
          )}
        </div>

        {isCompleted && (
          <div className="hospital-card border-l-4 border-l-success relative overflow-hidden">
            <SuccessBurst active={isCompleted} />
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-bold text-foreground mb-1">Tratamento Sugerido:</p>
                <p className="text-foreground">{patient.treatmentExplanation}</p>
                <p className="font-bold text-foreground mt-3 mb-1">Ação de Enfermagem:</p>
                <p className="text-foreground">{patient.nursingAction}</p>
              </div>
            </div>
          </div>
        )}

        {showFeedback && !isCorrect && (
          <div className="space-y-3">
            <div className="hospital-card border-l-4 border-l-destructive">
              <div className="flex items-start gap-3">
                <XCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-bold text-foreground mb-1">Tratamento Incorreto</p>
                  <p className="text-foreground">A combinação ainda não está completa. Os produtos em verde já foram confirmados como corretos e continuam selecionados — revise apenas o restante e tente novamente.</p>
                </div>
              </div>
            </div>
            <div className="flex justify-center">
              <button onClick={onRetry} className="hospital-btn-primary flex items-center gap-2">
                <RotateCcw className="w-4 h-4" />
                Tentar novamente
              </button>
            </div>
          </div>
        )}

        {!showFeedback && (
          <div className="flex justify-center">
            <button
              onClick={onConfirm}
              disabled={selectedProducts.length === 0}
              className={`hospital-btn-primary ${selectedProducts.length === 0 ? "opacity-50 cursor-not-allowed" : ""}`}
            >
              Confirmar Tratamento
            </button>
          </div>
        )}

        {isCompleted && (
          <div className="flex justify-center">
            <button onClick={onBack} className="hospital-btn-primary">
              Voltar ao Dashboard
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TreatmentScreen;
