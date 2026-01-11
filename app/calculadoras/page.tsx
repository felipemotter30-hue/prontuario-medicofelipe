"use client";
import { useState } from "react";

export default function Curb65Page() {
  const [itens, setItens] = useState({
    confusao: false,
    ureia: false,
    fr: false,
    pa: false,
    idade: false,
  });

  const pontos = Object.values(itens).filter(Boolean).length;

  function resultado() {
    if (pontos === 0 || pontos === 1) {
      return {
        risco: "Baixo risco",
        texto: "Mortalidade < 1,5%. Considerar tratamento ambulatorial.",
        cor: "text-green-600",
      };
    }
    if (pontos === 2) {
      return {
        risco: "Risco intermediário",
        texto: "Considerar internação hospitalar.",
        cor: "text-yellow-600",
      };
    }
    return {
      risco: "Alto risco",
      texto: "Alta mortalidade. Considerar UTI.",
      cor: "text-red-600",
    };
  }

  const res = resultado();

  const textoCopiar = `
CURB-65 – Pneumonia Adquirida na Comunidade

Pontuação: ${pontos}

Classificação:
${res.risco}

Conduta sugerida:
${res.texto}
`.trim();

  return (
    <div className="min-h-screen bg-black/40 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6 space-y-4">

        {/* HEADER */}
        <div>
          <h1 className="text-lg font-semibold">CURB-65 (Pneumonia)</h1>
          <p className="text-xs text-slate-500">
            Escore de gravidade para Pneumonia Adquirida na Comunidade
          </p>
        </div>

        {/* CHECKLIST */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 border rounded-lg p-2">
            <input type="checkbox" checked={itens.confusao}
              onChange={() => setItens({ ...itens, confusao: !itens.confusao })} />
            Confusão mental
          </label>

          <label className="flex items-center gap-2 border rounded-lg p-2">
            <input type="checkbox" checked={itens.ureia}
              onChange={() => setItens({ ...itens, ureia: !itens.ureia })} />
            Ureia ≥ 50 mg/dL (ou BUN &gt; 19)
          </label>

          <label className="flex items-center gap-2 border rounded-lg p-2">
            <input type="checkbox" checked={itens.fr}
              onChange={() => setItens({ ...itens, fr: !itens.fr })} />
            Frequência respiratória ≥ 30 irpm
          </label>

          <label className="flex items-center gap-2 border rounded-lg p-2">
            <input type="checkbox" checked={itens.pa}
              onChange={() => setItens({ ...itens, pa: !itens.pa })} />
            PA sistólica &lt; 90 ou diastólica ≤ 60
          </label>

          <label className="flex items-center gap-2 border rounded-lg p-2">
            <input type="checkbox" checked={itens.idade}
              onChange={() => setItens({ ...itens, idade: !itens.idade })} />
            Idade ≥ 65 anos
          </label>
        </div>

        {/* RESULTADO */}
        <div className="bg-slate-100 rounded-xl p-4 text-center space-y-1">
          <p className="text-xs font-semibold text-slate-500">RESULTADO</p>
          <p className="text-2xl font-bold">{pontos} pontos</p>
          <p className={`text-sm font-medium ${res.cor}`}>
            {res.risco} – {res.texto}
          </p>
        </div>

        {/* COPIAR */}
        <button
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(textoCopiar);
              alert("Resultado copiado!");
            } catch {
              const t = document.createElement("textarea");
              t.value = textoCopiar;
              document.body.appendChild(t);
              t.select();
              document.execCommand("copy");
              document.body.removeChild(t);
              alert("Resultado copiado!");
            }
          }}
          className="w-full border rounded-lg py-2 text-sm hover:bg-slate-50"
        >
          Copiar
        </button>

        {/* RODAPÉ */}
        <p className="text-[10px] text-slate-400">
          Fonte: CURB-65 – BTS Guidelines
        </p>

      </div>
    </div>
  );
}
