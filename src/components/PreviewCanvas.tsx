import { useEffect, useRef, useCallback } from "react";
import { useAppStore } from "../store";
import { ZoomIn, ZoomOut, Maximize, Eye, EyeOff } from "lucide-react";

export default function PreviewCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const maskImage = useAppStore((s) => s.maskImage);
  const originalImage = useAppStore((s) => s.originalImage);
  const background = useAppStore((s) => s.background);
  const showCompare = useAppStore((s) => s.showCompare);
  const scale = useAppStore((s) => s.canvasScale);
  const edgeBlur = useAppStore((s) => s.edgeBlur);
  const brightness = useAppStore((s) => s.brightness);
  const contrast = useAppStore((s) => s.contrast);
  const saturation = useAppStore((s) => s.saturation);
  const setScale = useAppStore((s) => s.setCanvasScale);
  const setShowCompare = useAppStore((s) => s.setShowCompare);

  const displayUrl = showCompare ? originalImage : maskImage;

  const fitScale = useCallback(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const padding = 48;
    const cw = container.clientWidth - padding;
    const ch = container.clientHeight - padding;
    const iw = canvas.width;
    const ih = canvas.height;
    if (iw === 0 || ih === 0) return;
    const s = Math.min(cw / iw, ch / ih, 1);
    setScale(Number(s.toFixed(3)));
  }, [setScale]);

  useEffect(() => {
    const timer = setTimeout(fitScale, 100);
    return () => clearTimeout(timer);
  }, [displayUrl, fitScale]);

  useEffect(() => {
    const onResize = () => fitScale();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [fitScale]);

  useEffect(() => {
    if (!displayUrl) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;

      if (background.type === "solid") {
        ctx.fillStyle = background.color;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      } else if (background.type === "gradient") {
        const gradientMatch = background.gradient.match(
          /linear-gradient\((?:(\d+)deg,\s*)?([^,]+),\s*([^,]+)(?:,\s*([^)]+))?\)/
        );
        if (gradientMatch) {
          const angle = parseInt(gradientMatch[1]) || 135;
          const stops = gradientMatch.slice(2).filter(Boolean);
          const radians = (angle * Math.PI) / 180;
          const cx = canvas.width / 2;
          const cy = canvas.height / 2;
          const length = Math.sqrt(cx * cx + cy * cy);
          const x1 = cx - length * Math.cos(radians);
          const y1 = cy - length * Math.sin(radians);
          const x2 = cx + length * Math.cos(radians);
          const y2 = cy + length * Math.sin(radians);
          const grd = ctx.createLinearGradient(x1, y1, x2, y2);
          stops.forEach((stop, i) => {
            const colorMatch = stop.match(/^#([0-9a-fA-F]{6})/);
            const percentMatch = stop.match(/(\d+)%/);
            const color = colorMatch ? `#${colorMatch[1]}` : "#667eea";
            const percent = percentMatch ? parseInt(percentMatch[1]) / 100 : i / (stops.length - 1);
            grd.addColorStop(percent, color);
          });
          ctx.fillStyle = grd;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
      } else if (background.type === "image") {
        const bgImg = new Image();
        bgImg.crossOrigin = "anonymous";
        bgImg.onload = () => {
          const scale = Math.max(canvas.width / bgImg.width, canvas.height / bgImg.height);
          const w = bgImg.width * scale;
          const h = bgImg.height * scale;
          const x = (canvas.width - w) / 2;
          const y = (canvas.height - h) / 2;
          ctx.drawImage(bgImg, x, y, w, h);
          drawForeground();
        };
        bgImg.onerror = drawForeground;
        bgImg.src = background.src;
        return;
      }

      drawForeground();

      function drawForeground() {
        ctx.save();

        const imgCanvas = document.createElement("canvas");
        imgCanvas.width = img.naturalWidth;
        imgCanvas.height = img.naturalHeight;
        const imgCtx = imgCanvas.getContext("2d")!;

        if (!showCompare) {
          imgCtx.filter = `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%)`;
          imgCtx.drawImage(img, 0, 0);

          if (edgeBlur > 0) {
            imgCtx.filter = `blur(${edgeBlur}px)`;
            imgCtx.globalCompositeOperation = "source-in";
            imgCtx.drawImage(imgCanvas, 0, 0);
            imgCtx.globalCompositeOperation = "source-over";
            imgCtx.filter = "none";
            imgCtx.drawImage(imgCanvas, 0, 0);
          }
        } else {
          imgCtx.drawImage(img, 0, 0);
        }

        ctx.drawImage(imgCanvas, 0, 0);
        ctx.restore();
      }
    };
    img.src = displayUrl;
  }, [displayUrl, background, showCompare, edgeBlur, brightness, contrast, saturation]);

  return (
    <div ref={containerRef} className="relative flex-1 flex flex-col min-h-0">
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 bg-surface/80 backdrop-blur rounded-lg px-3 py-2 border border-borderline">
        <button
          onClick={() => setScale(Math.max(0.1, scale - 0.1))}
          className="p-1.5 rounded hover:bg-borderline text-neutral-300 transition active:scale-95"
          title="缩小"
        >
          <ZoomOut size={16} />
        </button>
        <span className="text-xs text-neutral-400 font-mono w-12 text-center">
          {Math.round(scale * 100)}%
        </span>
        <button
          onClick={() => setScale(Math.min(3, scale + 0.1))}
          className="p-1.5 rounded hover:bg-borderline text-neutral-300 transition active:scale-95"
          title="放大"
        >
          <ZoomIn size={16} />
        </button>
        <div className="w-px h-4 bg-borderline mx-1" />
        <button
          onClick={fitScale}
          className="p-1.5 rounded hover:bg-borderline text-neutral-300 transition active:scale-95"
          title="适应画布"
        >
          <Maximize size={16} />
        </button>
        <div className="w-px h-4 bg-borderline mx-1" />
        <button
          onClick={() => setShowCompare(!showCompare)}
          className={[
            "p-1.5 rounded transition active:scale-95 flex items-center gap-1.5 text-xs",
            showCompare
              ? "bg-amber/20 text-amber"
              : "hover:bg-borderline text-neutral-300",
          ].join(" ")}
          title="对比原图"
        >
          {showCompare ? <Eye size={16} /> : <EyeOff size={16} />}
          <span className="font-mono">原图</span>
        </button>
      </div>

      <div className="flex-1 flex items-center justify-center overflow-hidden checkerboard p-6">
        <canvas
          ref={canvasRef}
          className="relative transition-transform duration-200 ease-out shadow-2xl"
          style={{
            transform: `scale(${scale})`,
            transformOrigin: "center center",
            maxWidth: "100%",
            maxHeight: "100%",
          }}
        />
      </div>
    </div>
  );
}
