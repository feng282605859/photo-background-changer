import { useState, useCallback } from "react";
import { useAppStore } from "../store";
import { useCanvasRenderer } from "../hooks/useCanvasRenderer";
import { Download, FileImage, FileType2, RotateCcw } from "lucide-react";

export default function ExportBar() {
  const maskImage = useAppStore((s) => s.maskImage);
  const background = useAppStore((s) => s.background);
  const edgeBlur = useAppStore((s) => s.edgeBlur);
  const brightness = useAppStore((s) => s.brightness);
  const contrast = useAppStore((s) => s.contrast);
  const saturation = useAppStore((s) => s.saturation);
  const reset = useAppStore((s) => s.reset);
  const { renderComposite } = useCanvasRenderer();
  const [format, setFormat] = useState<"png" | "jpg">("png");
  const [downloading, setDownloading] = useState(false);

  const handleDownload = useCallback(async () => {
    if (!maskImage) return;
    setDownloading(true);
    try {
      const result = await renderComposite(maskImage, background, {
        edgeBlur,
        brightness,
        contrast,
        saturation,
      });
      const link = document.createElement("a");
      const dataUrl =
        format === "jpg"
          ? result.dataUrl.replace("image/png", "image/jpeg")
          : result.dataUrl;
      link.href = dataUrl;
      link.download = `背景更换_${Date.now()}.${format}`;
      link.click();
    } finally {
      setDownloading(false);
    }
  }, [maskImage, background, format, renderComposite, edgeBlur, brightness, contrast, saturation]);

  return (
    <div className="h-16 bg-surface border-t border-borderline flex items-center justify-between px-5">
      <button
        onClick={reset}
        className="flex items-center gap-2 text-xs text-neutral-400 hover:text-white font-mono transition active:scale-95"
      >
        <RotateCcw size={14} />
        重新上传
      </button>

      <div className="flex items-center gap-3">
        <div className="flex bg-void rounded-lg p-0.5 border border-borderline">
          <button
            onClick={() => setFormat("png")}
            className={[
              "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono transition",
              format === "png"
                ? "bg-borderline text-white"
                : "text-neutral-400 hover:text-neutral-200",
            ].join(" ")}
          >
            <FileType2 size={12} />
            PNG
          </button>
          <button
            onClick={() => setFormat("jpg")}
            className={[
              "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono transition",
              format === "jpg"
                ? "bg-borderline text-white"
                : "text-neutral-400 hover:text-neutral-200",
            ].join(" ")}
          >
            <FileImage size={12} />
            JPG
          </button>
        </div>

        <button
          onClick={handleDownload}
          disabled={downloading}
          className={[
            "flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-medium transition active:scale-95",
            downloading
              ? "bg-amber/50 text-white cursor-wait"
              : "bg-amber text-void hover:bg-amber-light",
          ].join(" ")}
        >
          <Download size={16} />
          {downloading ? "生成中..." : "导出图片"}
        </button>
      </div>
    </div>
  );
}
