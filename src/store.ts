import { create } from "zustand";

export type BackgroundOption =
  | { type: "transparent" }
  | { type: "solid"; color: string }
  | { type: "gradient"; gradient: string }
  | { type: "image"; src: string };

type Phase = "upload" | "processing" | "editing";

interface AppState {
  phase: Phase;
  originalImage: string | null;
  maskImage: string | null;
  background: BackgroundOption;
  canvasScale: number;
  showCompare: boolean;
  processingProgress: number;
  edgeBlur: number;
  brightness: number;
  contrast: number;
  saturation: number;
  setPhase: (phase: Phase) => void;
  setOriginalImage: (url: string | null) => void;
  setMaskImage: (url: string | null) => void;
  setBackground: (bg: BackgroundOption) => void;
  setCanvasScale: (scale: number) => void;
  setShowCompare: (show: boolean) => void;
  setProcessingProgress: (progress: number) => void;
  setEdgeBlur: (value: number) => void;
  setBrightness: (value: number) => void;
  setContrast: (value: number) => void;
  setSaturation: (value: number) => void;
  reset: () => void;
}

const initialBackground: BackgroundOption = { type: "solid", color: "#ffffff" };

export const useAppStore = create<AppState>((set) => ({
  phase: "upload",
  originalImage: null,
  maskImage: null,
  background: initialBackground,
  canvasScale: 1,
  showCompare: false,
  processingProgress: 0,
  edgeBlur: 0,
  brightness: 100,
  contrast: 100,
  saturation: 100,
  setPhase: (phase) => set({ phase }),
  setOriginalImage: (url) => set({ originalImage: url }),
  setMaskImage: (url) => set({ maskImage: url }),
  setBackground: (bg) => set({ background: bg }),
  setCanvasScale: (scale) => set({ canvasScale: scale }),
  setShowCompare: (show) => set({ showCompare: show }),
  setProcessingProgress: (progress) => set({ processingProgress: progress }),
  setEdgeBlur: (value) => set({ edgeBlur: value }),
  setBrightness: (value) => set({ brightness: value }),
  setContrast: (value) => set({ contrast: value }),
  setSaturation: (value) => set({ saturation: value }),
  reset: () =>
    set({
      phase: "upload",
      originalImage: null,
      maskImage: null,
      background: initialBackground,
      canvasScale: 1,
      showCompare: false,
      processingProgress: 0,
      edgeBlur: 0,
      brightness: 100,
      contrast: 100,
      saturation: 100,
    }),
}));
