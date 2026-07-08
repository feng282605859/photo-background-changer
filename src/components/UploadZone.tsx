import { useCallback, useState } from "react";
import { Upload, Image as ImageIcon, X } from "lucide-react";
import { useAppStore } from "../store";

export default function UploadZone() {
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const setOriginalImage = useAppStore((s) => s.setOriginalImage);
  const setPhase = useAppStore((s) => s.setPhase);

  const handleFile = useCallback(
    (file: File) => {
      setError(null);
      if (!file.type.startsWith("image/")) {
        setError("请上传图片文件（JPG / PNG / WebP）");
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        setError("图片大小不能超过 10MB");
        return;
      }
      const url = URL.createObjectURL(file);
      setOriginalImage(url);
      setPhase("processing");
    },
    [setOriginalImage, setPhase]
  );

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  }, []);

  const onDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
  }, []);

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const onInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  return (
    <div className="flex flex-col items-center justify-center h-full px-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="mb-8 text-center">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-white tracking-wide mb-3">
          背景更换工坊
        </h1>
        <p className="text-sm text-neutral-400 font-mono">
          上传照片，一键抠图，随心换背景
        </p>
      </div>

      <label
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        className={[
          "relative flex flex-col items-center justify-center w-full max-w-2xl h-80 rounded-2xl border-2 border-dashed transition-all duration-300 cursor-pointer",
          "bg-surface border-borderline",
          dragOver
            ? "border-amber scale-[1.02] shadow-[0_0_30px_rgba(212,160,23,0.15)]"
            : "hover:border-neutral-500 hover:bg-[#1c1f26]",
        ].join(" ")}
      >
        <input
          type="file"
          accept="image/png,image/jpeg,image/webp"
          className="hidden"
          onChange={onInputChange}
        />
        <div className="flex flex-col items-center gap-4">
          <div
            className={[
              "w-16 h-16 rounded-full flex items-center justify-center transition-transform duration-300",
              dragOver ? "bg-amber/20 scale-110" : "bg-borderline",
            ].join(" ")}
          >
            <Upload
              size={28}
              className={dragOver ? "text-amber" : "text-neutral-300"}
            />
          </div>
          <div className="text-center">
            <p className="text-base text-white font-medium mb-1">
              点击或拖拽上传照片
            </p>
            <p className="text-xs text-neutral-500 font-mono">
              支持 JPG、PNG、WebP · 最大 10MB
            </p>
          </div>
        </div>
      </label>

      {error && (
        <div className="mt-4 flex items-center gap-2 text-sm text-red-400 bg-red-400/10 px-4 py-2 rounded-lg">
          <X size={14} />
          <span>{error}</span>
        </div>
      )}

      <div className="mt-10 w-full max-w-3xl">
        <p className="text-xs text-neutral-500 font-mono mb-3 text-center">
          示例效果
        </p>
        <div className="flex gap-4 overflow-x-auto pb-4 justify-center">
          {[
            { from: "from-rose-400", to: "to-orange-300", label: "电商白底" },
            { from: "from-violet-500", to: "to-fuchsia-500", label: "社交媒体" },
            { from: "from-emerald-400", to: "to-cyan-400", label: "证件照" },
          ].map((item, idx) => (
            <div
              key={idx}
              className="flex-shrink-0 w-40 h-28 rounded-xl bg-gradient-to-br flex items-center justify-center text-white font-mono text-xs shadow-lg"
              style={{
                background: `linear-gradient(135deg, var(--tw-gradient-from), var(--tw-gradient-to))`,
              }}
            >
              <div className="flex flex-col items-center gap-2">
                <ImageIcon size={20} className="opacity-80" />
                <span className="opacity-90">{item.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
