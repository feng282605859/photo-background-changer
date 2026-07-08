import { useEffect } from "react";
import { useAppStore } from "../store";
import { useBackgroundRemoval } from "../hooks/useBackgroundRemoval";
import { Loader2 } from "lucide-react";

export default function ProcessingOverlay() {
  const phase = useAppStore((s) => s.phase);
  const originalImage = useAppStore((s) => s.originalImage);
  const progress = useAppStore((s) => s.processingProgress);
  const setProgress = useAppStore((s) => s.setProcessingProgress);
  const setMaskImage = useAppStore((s) => s.setMaskImage);
  const setPhase = useAppStore((s) => s.setPhase);
  const { process } = useBackgroundRemoval();

  useEffect(() => {
    if (phase === "processing" && originalImage) {
      setProgress(0);
      process(originalImage, {
        onProgress: (p) => setProgress(p),
        onSuccess: (url) => {
          setMaskImage(url);
          setPhase("editing");
        },
        onError: () => {
          // On error, fallback to original image as mask (no removal)
          setMaskImage(originalImage);
          setPhase("editing");
        },
      });
    }
  }, [phase, originalImage, process, setProgress, setMaskImage, setPhase]);

  if (phase !== "processing") return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-void/90 backdrop-blur-sm animate-in fade-in duration-300">
      <Loader2 size={40} className="text-amber animate-spin mb-6" />
      <h2 className="font-display text-2xl text-white mb-2">正在智能抠图</h2>
      <p className="text-xs text-neutral-400 font-mono mb-6">
        首次加载模型可能需要一些时间，请耐心等待
      </p>
      <div className="w-72 h-1 bg-borderline rounded-full overflow-hidden">
        <div
          className="h-full bg-amber transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="mt-3 text-xs text-neutral-500 font-mono">{progress}%</p>
    </div>
  );
}
