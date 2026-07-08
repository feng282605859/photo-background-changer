import { useAppStore } from "../store";
import { Wand2, Sun, Contrast, Droplets } from "lucide-react";

export default function AdjustmentPanel() {
  const edgeBlur = useAppStore((s) => s.edgeBlur);
  const brightness = useAppStore((s) => s.brightness);
  const contrast = useAppStore((s) => s.contrast);
  const saturation = useAppStore((s) => s.saturation);
  const setEdgeBlur = useAppStore((s) => s.setEdgeBlur);
  const setBrightness = useAppStore((s) => s.setBrightness);
  const setContrast = useAppStore((s) => s.setContrast);
  const setSaturation = useAppStore((s) => s.setSaturation);

  const controls = [
    {
      key: "edgeBlur",
      label: "边缘羽化",
      icon: <Wand2 size={12} />,
      value: edgeBlur,
      min: 0,
      max: 10,
      step: 0.5,
      unit: "px",
      onChange: setEdgeBlur,
      description: "柔化抠图边缘，使融合更自然",
    },
    {
      key: "brightness",
      label: "亮度",
      icon: <Sun size={12} />,
      value: brightness,
      min: 0,
      max: 200,
      step: 1,
      unit: "%",
      onChange: setBrightness,
      description: "调整前景亮度",
    },
    {
      key: "contrast",
      label: "对比度",
      icon: <Contrast size={12} />,
      value: contrast,
      min: 0,
      max: 200,
      step: 1,
      unit: "%",
      onChange: setContrast,
      description: "调整前景对比度",
    },
    {
      key: "saturation",
      label: "饱和度",
      icon: <Droplets size={12} />,
      value: saturation,
      min: 0,
      max: 200,
      step: 1,
      unit: "%",
      onChange: setSaturation,
      description: "调整前景色彩饱和度",
    },
  ];

  return (
    <div className="space-y-5">
      <p className="text-[10px] text-neutral-500 font-mono uppercase tracking-wider mb-3">
        前景调整
      </p>
      {controls.map((control) => (
        <div key={control.key} className="space-y-1.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              {control.icon}
              <span className="text-xs text-neutral-300 font-mono">{control.label}</span>
            </div>
            <span className="text-xs text-amber font-mono">
              {typeof control.value === "number" && control.value % 1 !== 0
                ? control.value.toFixed(1)
                : control.value}
              {control.unit}
            </span>
          </div>
          <input
            type="range"
            min={control.min}
            max={control.max}
            step={control.step}
            value={control.value}
            onChange={(e) => control.onChange(parseFloat(e.target.value))}
            className="w-full h-1.5 bg-borderline rounded-full appearance-none cursor-pointer
              [&::-webkit-slider-thumb]:appearance-none
              [&::-webkit-slider-thumb]:w-4
              [&::-webkit-slider-thumb]:h-4
              [&::-webkit-slider-thumb]:rounded-full
              [&::-webkit-slider-thumb]:bg-amber
              [&::-webkit-slider-thumb]:cursor-pointer
              [&::-webkit-slider-thumb]:shadow-[0_0_10px_rgba(212,160,23,0.5)]
              [&::-webkit-slider-thumb]:transition
              [&::-webkit-slider-thumb]:hover:scale-110
              [&::-moz-range-thumb]:w-4
              [&::-moz-range-thumb]:h-4
              [&::-moz-range-thumb]:rounded-full
              [&::-moz-range-thumb]:bg-amber
              [&::-moz-range-thumb]:cursor-pointer
              [&::-moz-range-thumb]:border-none
              [&::-moz-range-thumb]:shadow-[0_0_10px_rgba(212,160,23,0.5)]"
          />
          <p className="text-[10px] text-neutral-500 font-mono">{control.description}</p>
        </div>
      ))}
    </div>
  );
}
