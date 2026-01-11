"use client";

import { useState } from "react";

export default function AnamnesePage() {
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("");
  const [admissao, setAdmissao] = useState("Demanda Espontânea");

  const [comorbidades, setComorbidades] = useState("");
  const [cirurgias, setCirurgias] = useState("");
  const [alergias, setAlergias] = useState("");

  const [habitos, setHabitos] = useState<string[]>([]);

  function toggleHabito(value: string) {
    setHabitos((prev) =>
      prev.includes(value)
        ? prev.filter((h) => h !== value)
        : [...prev, value]
    );
  }

  const textoProntuario = `
PS CLÍNICA MÉDICA - PLANTÃO DIURNO
PACIENTE: ${nome || "Não identificado"}, ${idade || "?"} anos.
ADMISSÃO: ${admissao}

# ANTECEDENTES:
Comorbidades: ${comorbidades || "Nega"}
Cirurgias: ${cirurgias || "Nega"}
Hábitos: ${
    habitos.length > 0 ? habitos.join(", ") : "Nega tabagismo, etilismo ou drogas."
  }
ALERGIAS: ${alergias || "Nega"}
MEDICAÇÕES: Nega uso contínuo

# S (SUBJETIVO):
QP: Não referida
HDA: Paciente refere...

# O (OBJETIVO):
SSVV: PA: - FC: - FR: - Sat: -% Tax: -ºC HGT: -
GERAL: -
AR: - | ACV: - | ABD: - | NEURO: -

# A (AVALIAÇÃO):
HD: A esclarecer

# P (CONDUTA):

(Ver receita anexa)

ALTA MÉDICA:
- Oriento uso correto das medicações prescritas.
- Oriento sinais de alarme e retorno se necessário.
`;

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* FORMULÁRIO */}
        <div className="bg-white rounded-xl border shadow-sm p-4 space-y-4">
          <h2 className="font-semibold text-lg">Dados do Paciente</h2>

          <input
            className="w-full border rounded p-2"
            placeholder="Nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />

          <input
            className="w-full border rounded p-2"
            placeholder="Idade"
            value={idade}
            onChange={(e) => setIdade(e.target.value)}
          />

          <select
            className="w-full border rounded p-2"
            value={admissao}
            onChange={(e) => setAdmissao(e.target.value)}
          >
            <option>Demanda Espontânea</option>
            <option>Referenciado</option>
            <option>SAMU</option>
          </select>

          <h3 className="font-medium pt-2">Hábitos de vida</h3>

          {["Tabagista", "Etilista", "Usuário de drogas", "Sedentário"].map(
            (h) => (
              <label key={h} className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={habitos.includes(h)}
                  onChange={() => toggleHabito(h)}
                />
                {h}
              </label>
            )
          )}

          <input
            className="w-full border rounded p-2"
            placeholder="Comorbidades"
            value={comorbidades}
            onChange={(e) => setComorbidades(e.target.value)}
          />

          <input
            className="w-full border rounded p-2"
            placeholder="Cirurgias prévias"
            value={cirurgias}
            onChange={(e) => setCirurgias(e.target.value)}
          />

          <input
            className="w-full border rounded p-2"
            placeholder="Alergias"
            value={alergias}
            onChange={(e) => setAlergias(e.target.value)}
          />
        </div>

        {/* PRONTUÁRIO */}
        <div className="bg-white rounded-xl border shadow-sm p-4">
          <h2 className="font-semibold mb-3">Texto para Prontuário</h2>
          <pre className="whitespace-pre-wrap text-sm font-mono">
            {textoProntuario}
          </pre>
        </div>

      </div>
    </div>
  );
}
