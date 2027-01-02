import { create } from "zustand";

// 스토어 생성
const useForge = create((set) => ({
  ore: 1,
  mine: () => set((state) => ({ ore: state.ore + 1 })),
  swords: 0,
  craft: () =>
    set((state) => {
      if (state.ore < 2) return;
      return {
        ore: state.ore - 2,
        swords: state.swords + 1,
      };
    }),
  lack: () =>
    set((state) => {
      if (state.ore >= 2) return;
      return {
        ore: 2,
      };
    }),
}));

export default useForge;
