import { useState, useRef, useCallback } from "react";
import { useAppStore } from "../store";
import { presetSolidColors, presetGradients } from "../constants/gradients";
import { sampleBackgrounds } from "../constants/sampleBackgrounds";
import AdjustmentPanel from "./AdjustmentPanel";
import { Palette, Sparkles, ImagePlus, Layers, Sliders } from "lucide-react";

type TabKey = "solid" | "gradient" | "scene" | "custom" | "adjust";

export default function BackgroundPanel() {
  const background = useAppStore((s) => s.background);
  const setBackground = useAppStore((s) => s.setBackground);
  const [activeTab, setActiveTab] = useState<TabKey>("solid");
  const [customColor, setCustomColor] = useState("#D4A017");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const tabs: { key: TabKey; label: string; icon: React.ReactNode }[] = [
    { key: "solid", label: "纯色", icon: <Palette size={14} /> },
    { key: "gradient", label: "渐变", icon: <Sparkles size={14} /> },
    { key: "scene", label: "场景", icon: <Layers size={14} /> },
    { key: "custom", label: "自定义", icon: <ImagePlus size={14} /> },
    { key: "adjust", label: "调整", icon: <Sliders size={14} /> },
  ];

  const handleCustomBgUpload = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const url = URL.createObjectURL(file);
      setBackground({ type: "image", src: url });
      setActiveTab("custom");
    },
    [setBackground]
  );

  const isSelected = (bg: typeof background) => {
    if (bg.type !== background.type) return false;
    if (bg.type === "solid") return (bg as { color: string }).color === (background as { color: string }).color;
    if (bg.type === "gradient") return (bg as { gradient: string }).gradient === (background as { gradient: string }).gradient;
    if (bg.type === "image") return (bg as { src: string }).src === (background as { src: string }).src;
    return true;
  };

  return (
    <div className="w-full md:w-[360px] bg-surface border-l border-borderline flex flex-col h-full">
      <div className="px-5 py-4 border-b border-borderline">
        <h3 className="text-sm font-medium text-white font-mono">背景替换</h3>
        <p className="text-[10px] text-neutral-500 font-mono mt-0.5">
          选择下方背景实时预览效果
        </p>
      </div>

      <div className="flex px-3 pt-3 gap-1 overflow-x-auto">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setActiveTab(t.key)}
            className={[
              "flex-shrink-0 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-mono transition",
              activeTab === t.key
                ? "bg-amber/15 text-amber border border-amber/30"
                : "text-neutral-400 hover:text-white hover:bg-borderline border border-transparent",
            ].join(" ")}
          >
            {t.icon}
            {t.label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === "solid" && (
          <div className="space-y-4">
            <div>
              <p className="text-[10px] text-neutral-500 font-mono mb-2 uppercase tracking-wider">
                预设色板
              </p>
              <div className="grid grid-cols-8 gap-2">
                {presetSolidColors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setBackground({ type: "solid", color })}
                    className={[
                      "w-7 h-7 rounded-full border transition transform",
                      isSelected({ type: "solid", color })
                        ? "border-amber scale-110 shadow-[0_0_0_2px_rgba(212,160,23,0.4)]"
                        : "border-transparent hover:scale-105 hover:border-white/30",
                    ].join(" ")}
                    style={{ backgroundColor: color }}
                    title={color}
                  />
                ))}
              </div>
            </div>
            <div>
              <p className="text-[10px] text-neutral-500 font-mono mb-2 uppercase tracking-wider">
                自定义颜色
              </p>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={customColor}
                  onChange={(e) => {
                    setCustomColor(e.target.value);
                    setBackground({ type: "solid", color: e.target.value });
                  }}
                  className="w-10 h-10 rounded-lg border border-borderline bg-transparent cursor-pointer"
                />
                <span className="text-xs text-neutral-300 font-mono uppercase">
                  {customColor}
                </span>
              </div>
            </div>
          </div>
        )}

        {activeTab === "gradient" && (
          <div>
            <p className="text-[10px] text-neutral-500 font-mono mb-2 uppercase tracking-wider">
              预设渐变
            </p>
            <div className="grid grid-cols-2 gap-3">
              {presetGradients.map((g) => (
                <button
                  key={g.name}
                  onClick={() => setBackground({ type: "gradient", gradient: g.value })}
                  className={[
                    "relative h-16 rounded-xl overflow-hidden transition transform",
                    isSelected({ type: "gradient", gradient: g.value })
                      ? "ring-2 ring-amber scale-[1.02]"
                      : "hover:scale-[1.03] hover:shadow-lg",
                  ].join(" ")}
                  style={{ background: g.value }}
                >
                  <span className="absolute bottom-1.5 left-2 text-[10px] text-white/90 font-mono drop-shadow">
                    {g.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab === "scene" && (
          <div>
            <p className="text-[10px] text-neutral-500 font-mono mb-2 uppercase tracking-wider">
              场景预设
            </p>
            <div className="grid grid-cols-2 gap-3">
              {sampleBackgrounds.map((bg) => (
                <button
                  key={bg.id}
                  onClick={() => setBackground({ type: "image", src: bg.src })}
                  className={[
                    "relative h-20 rounded-xl overflow-hidden transition transform bg-cover bg-center",
                    isSelected({ type: "image", src: bg.src })
                      ? "ring-2 ring-amber scale-[1.02]"
                      : "hover:scale-[1.03] hover:shadow-lg",
                  ].join(" ")}
                  style={{ backgroundImage: `url(${bg.src})` }}
                >
                  <span className="absolute bottom-1.5 left-2 text-[10px] text-white/90 font-mono drop-shadow">
                    {bg.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab === "custom" && (
          <div className="flex flex-col items-center justify-center py-10 gap-4">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="w-full h-32 rounded-xl border-2 border-dashed border-borderline hover:border-amber flex flex-col items-center justify-center gap-2 transition"
            >
              <ImagePlus size={24} className="text-neutral-400" />
              <span className="text-xs text-neutral-400 font-mono">
                上传自定义背景图
              </span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleCustomBgUpload}
            />
            <button
              onClick={() => setBackground({ type: "transparent" })}
              className={[
                "w-full py-2 rounded-lg text-xs font-mono border transition",
                background.type === "transparent"
                  ? "border-amber text-amber bg-amber/10"
                  : "border-borderline text-neutral-400 hover:text-white hover:border-neutral-500",
              ].join(" ")}
            >
              透明背景
            </button>
          </div>
        )}

        {activeTab === "adjust" && <AdjustmentPanel />}
      </div>
    </div>
  );
}
