import { create } from "zustand";

type ProntuarioState = {
  nome: string;
  idade: string;
  habitos: string[];
  setNome: (v: string) => void;
  setIdade: (v: string) => void;
  toggleHabito: (h: string) => void;
};

export const useProntuarioStore = create<ProntuarioState>((set, get) => ({
  nome: "",
  idade: "",
  habitos: [],
  setNome: (nome) => set({ nome }),
  setIdade: (idade) => set({ idade }),
  toggleHabito: (h) =>
    set({
      habitos: get().habitos.includes(h)
        ? get().habitos.filter((x) => x !== h)
        : [...get().habitos, h],
    }),
}));
