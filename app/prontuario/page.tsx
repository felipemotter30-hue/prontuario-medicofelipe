"use client";
import { useState } from "react";

/* ================= UTIL ================= */
function Checkbox({ label, checked, onChange }: any) {
  return (
    <label className="flex items-center gap-2 text-sm">
      <input type="checkbox" checked={checked} onChange={onChange} />
      {label}
    </label>
  );
}

function NormalButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="text-[10px] px-2 py-0.5 border rounded text-slate-500 hover:bg-slate-100"
    >
      NORMAL
    </button>
  );
}

function ExameLinha({ titulo, textoNormal, valor, setValor }: any) {
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="text-xs font-medium">{titulo}</span>
        <NormalButton onClick={() => !valor && setValor(textoNormal)} />
      </div>
      <textarea
        rows={1}
        className="input resize-none"
        value={valor}
        onChange={(e) => setValor(e.target.value)}
      />
    </div>
  );
}

/* ================= PAGE ================= */
export default function ProntuarioPage() {
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("");

  const [habitos, setHabitos] = useState({
    tabagista: false,
    etilista: false,
    drogas: false,
    sedentario: false,
  });

  const [comorbidades, setComorbidades] = useState("");
  const [alergias, setAlergias] = useState("");
  const [cirurgias, setCirurgias] = useState("");

  const [meds, setMeds] = useState<any[]>([]);
  const [medNome, setMedNome] = useState("");
  const [medDose, setMedDose] = useState("");
  const [medPos, setMedPos] = useState("");

  const [qp, setQp] = useState("");
  const [hda, setHda] = useState("");

  const [eg, setEg] = useState("");
  const [cardio, setCardio] = useState("");
  const [pulm, setPulm] = useState("");
  const [abd, setAbd] = useState("");
  const [neuro, setNeuro] = useState("");
  const [pele, setPele] = useState("");
  const [ext, setExt] = useState("");
  const [extra, setExtra] = useState("");

  const [avaliacao, setAvaliacao] = useState("");
  const [plano, setPlano] = useState("");

  /* ===== IA ===== */
  const [loadingIA, setLoadingIA] = useState(false);
  const [sugestoesIA, setSugestoesIA] = useState<string[]>([]);
  const [erroIA, setErroIA] = useState("");

  const habitosTexto =
    Object.entries(habitos)
      .filter(([_, v]) => v)
      .map(([k]) => k)
      .join(", ") || "Nega";

  const texto = `
PS CLÍNICA MÉDICA - PLANTÃO DIURNO
PACIENTE: ${nome || "Não identificado"}, ${idade || "?"} anos.

# ANTECEDENTES
Comorbidades: ${comorbidades || "Nega"}
Cirurgias: ${cirurgias || "Nega"}
Hábitos: ${habitosTexto}
Alergias: ${alergias || "Nega"}
Medicações: ${
    meds.length
      ? meds.map((m) => `${m.nome} ${m.dose} (${m.pos})`).join("; ")
      : "Nega uso contínuo"
  }

# S (SUBJETIVO)
QP: ${qp || "-"}
HDA: ${hda || "-"}

# O (OBJETIVO)
EG: ${eg || "-"}
Cardíaco: ${cardio || "-"}
Pulmonar: ${pulm || "-"}
Abdominal: ${abd || "-"}
Neurológico: ${neuro || "-"}
Pele: ${pele || "-"}
Extremidades: ${ext || "-"}
${extra ? `Extra: ${extra}` : ""}

# A (AVALIAÇÃO)
${avaliacao || "-"}

# P (PLANO)
${plano || "-"}
`.trim();

  async function sugerirDiagnosticosIA() {
    setLoadingIA(true);
    setErroIA("");
    setSugestoesIA([]);

    try {
      const res = await fetch("/api/ia-diagnostico", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ texto }),
      });

      const data = await res.json();

      if (data?.diagnosticos?.length) {
        setSugestoesIA(data.diagnosticos);
      } else {
        setErroIA("Nenhuma sugestão encontrada.");
      }
    } catch {
      setErroIA("Erro ao consultar IA.");
    } finally {
      setLoadingIA(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-7xl mx-auto">

        {/* ESQUERDA */}
        <div className="space-y-4">

          <div className="bg-white rounded-xl p-4 space-y-2">
            <h2 className="font-semibold">Identificação</h2>
            <input className="input" placeholder="Nome" value={nome} onChange={e => setNome(e.target.value)} />
            <input className="input" placeholder="Idade" value={idade} onChange={e => setIdade(e.target.value)} />
          </div>

          <div className="bg-white rounded-xl p-4 space-y-2">
            <h2 className="font-semibold">Hábitos de Vida</h2>
            <Checkbox label="Tabagista" checked={habitos.tabagista} onChange={() => setHabitos({ ...habitos, tabagista: !habitos.tabagista })} />
            <Checkbox label="Etilista" checked={habitos.etilista} onChange={() => setHabitos({ ...habitos, etilista: !habitos.etilista })} />
            <Checkbox label="Usuário de drogas" checked={habitos.drogas} onChange={() => setHabitos({ ...habitos, drogas: !habitos.drogas })} />
            <Checkbox label="Sedentário" checked={habitos.sedentario} onChange={() => setHabitos({ ...habitos, sedentario: !habitos.sedentario })} />
          </div>

          <div className="bg-white rounded-xl p-4 space-y-2">
            <input className="input" placeholder="Comorbidades" value={comorbidades} onChange={e => setComorbidades(e.target.value)} />
            <input className="input" placeholder="Alergias" value={alergias} onChange={e => setAlergias(e.target.value)} />
            <input className="input" placeholder="Cirurgias prévias" value={cirurgias} onChange={e => setCirurgias(e.target.value)} />
          </div>

          <div className="bg-white rounded-xl p-4 space-y-2">
            <h2 className="font-semibold">Medicação Contínua</h2>
            <input className="input" placeholder="Nome" value={medNome} onChange={e => setMedNome(e.target.value)} />
            <input className="input" placeholder="Dose" value={medDose} onChange={e => setMedDose(e.target.value)} />
            <input className="input" placeholder="Posologia" value={medPos} onChange={e => setMedPos(e.target.value)} />
            <button
              className="bg-blue-600 text-white rounded py-1"
              onClick={() => {
                if (medNome) {
                  setMeds([...meds, { nome: medNome, dose: medDose, pos: medPos }]);
                  setMedNome(""); setMedDose(""); setMedPos("");
                }
              }}
            >
              Adicionar
            </button>
          </div>

          <div className="bg-white rounded-xl p-4 space-y-2">
            <h2 className="font-semibold">S — Subjetivo</h2>
            <input className="input" placeholder="QP" value={qp} onChange={e => setQp(e.target.value)} />
            <textarea className="input" rows={2} placeholder="HDA" value={hda} onChange={e => setHda(e.target.value)} />
          </div>

          <div className="bg-white rounded-xl p-4 space-y-2">
            <h2 className="font-semibold">O — Objetivo</h2>
            <ExameLinha titulo="Estado Geral" textoNormal="Em bom estado geral, hidratado, orientado, acianótico, anictérico, eupneico em ar ambiente." valor={eg} setValor={setEg} />
            <ExameLinha titulo="Cardíaco" textoNormal="BCRNF em 2 tempos sem sopros, TEC < 3s." valor={cardio} setValor={setCardio} />
            <ExameLinha titulo="Pulmonar" textoNormal="MV + bilateralmente, simétrico, sem RA." valor={pulm} setValor={setPulm} />
            <ExameLinha titulo="Abdominal" textoNormal="Abdome plano, flácido, indolor, RHA +." valor={abd} setValor={setAbd} />
            <ExameLinha titulo="Neurológico" textoNormal="ECG 15, lúcido, orientado, sem déficits focais." valor={neuro} setValor={setNeuro} />
            <ExameLinha titulo="Pele" textoNormal="Coradas, hidratadas, sem lesões." valor={pele} setValor={setPele} />
            <ExameLinha titulo="Extremidades" textoNormal="Sem edema, pulsos palpáveis." valor={ext} setValor={setExt} />
            <textarea className="input" placeholder="Exame físico extra" value={extra} onChange={e => setExtra(e.target.value)} />
          </div>

          <div className="bg-white rounded-xl p-4">
            <h2 className="font-semibold">A — Avaliação</h2>
            <textarea className="input" rows={2} value={avaliacao} onChange={e => setAvaliacao(e.target.value)} />
          </div>

          <div className="bg-white rounded-xl p-4 space-y-2">
            <h2 className="font-semibold">P — Plano</h2>
            <textarea className="input" rows={3} value={plano} onChange={e => setPlano(e.target.value)} />

            <button
              onClick={sugerirDiagnosticosIA}
              className="bg-emerald-600 text-white rounded py-2 w-full"
            >
              {loadingIA ? "Analisando..." : "Sugerir Diagnósticos com IA"}
            </button>

            {sugestoesIA.length > 0 && (
              <div className="bg-slate-50 border rounded p-3 text-sm">
                <p className="font-semibold mb-2">Sugestões de Diagnóstico:</p>
                <ul className="list-disc ml-5 space-y-1">
                  {sugestoesIA.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              </div>
            )}

            {erroIA && (
              <p className="text-xs text-red-500">{erroIA}</p>
            )}
          </div>

        </div>

        {/* DIREITA */}
        <div className="bg-slate-50 rounded-xl p-4 flex flex-col">
          <pre className="text-sm whitespace-pre-wrap flex-1">{texto}</pre>
          <button
  onClick={async () => {
    try {
      await navigator.clipboard.writeText(texto);
      alert("Prontuário copiado com sucesso!");
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = texto;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      alert("Prontuário copiado com sucesso!");
    }
  }}
  className="mt-3 bg-blue-600 text-white rounded py-2"
>
  Copiar prontuário
</button>
        </div>

      </div>
    </div>
  );
}
