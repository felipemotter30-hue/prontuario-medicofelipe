import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (!body?.texto) {
      return NextResponse.json(
        { error: "Texto não enviado" },
        { status: 400 }
      );
    }

    const texto = body.texto.toLowerCase();
    const diagnosticos: string[] = [];

    const regras = [
      { termos: ["tosse"], dx: ["IVAS", "Bronquite aguda"] },
      { termos: ["febre"], dx: ["Síndrome infecciosa"] },
      { termos: ["cefaleia", "dor de cabeça"], dx: ["Cefaleia inespecífica", "Enxaqueca"] },
      { termos: ["dor abdominal"], dx: ["Dor abdominal a esclarecer", "Gastroenterite"] },
      { termos: ["náusea", "vomito", "vômito"], dx: ["Gastroenterite aguda"] },
      { termos: ["diarreia"], dx: ["Gastroenterite", "Diarreia aguda"] },
      { termos: ["dor torácica"], dx: ["SCA (avaliar)", "Dor torácica inespecífica"] },
      { termos: ["falta de ar", "dispneia"], dx: ["Pneumonia", "Asma/DPOC descompensado"] },
      { termos: ["tontura"], dx: ["Vertigem", "Hipotensão"] },
    ];

    for (const regra of regras) {
      if (regra.termos.some(t => texto.includes(t))) {
        diagnosticos.push(...regra.dx);
      }
    }

    if (diagnosticos.length === 0) {
      diagnosticos.push("Hipótese diagnóstica a esclarecer");
    }

    return NextResponse.json({ diagnosticos });

  } catch (error) {
    return NextResponse.json(
      { error: "Erro interno na IA" },
      { status: 400 }
    );
  }
}
