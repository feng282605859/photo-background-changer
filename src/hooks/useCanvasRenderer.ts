import { useCallback, useRef } from "react";
import type { BackgroundOption } from "../store";

export interface RenderResult {
  dataUrl: string;
  width: number;
  height: number;
}

export interface RenderOptions {
  edgeBlur?: number;
  brightness?: number;
  contrast?: number;
  saturation?: number;
}

export function useCanvasRenderer() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const getCanvas = useCallback(() => {
    if (!canvasRef.current) {
      canvasRef.current = document.createElement("canvas");
    }
    return canvasRef.current;
  }, []);

  const renderComposite = useCallback(
    (
      foregroundUrl: string,
      background: BackgroundOption,
      options: RenderOptions = {},
      maxSize = 2048
    ): Promise<RenderResult> => {
      return new Promise((resolve, reject) => {
        const fgImg = new Image();
        fgImg.crossOrigin = "anonymous";
        fgImg.onload = () => {
          const canvas = getCanvas();
          let w = fgImg.naturalWidth;
          let h = fgImg.naturalHeight;
          if (w > maxSize || h > maxSize) {
            const scale = maxSize / Math.max(w, h);
            w = Math.round(w * scale);
            h = Math.round(h * scale);
          }
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            reject(new Error("Canvas 2D context not available"));
            return;
          }

          if (background.type === "solid") {
            ctx.fillStyle = background.color;
            ctx.fillRect(0, 0, w, h);
          } else if (background.type === "gradient") {
            const gradientMatch = background.gradient.match(
              /linear-gradient\((?:(\d+)deg,\s*)?([^,]+),\s*([^,]+)(?:,\s*([^)]+))?\)/
            );
            if (gradientMatch) {
              const angle = parseInt(gradientMatch[1]) || 135;
              const stops = gradientMatch.slice(2).filter(Boolean);
              const radians = (angle * Math.PI) / 180;
              const cx = w / 2;
              const cy = h / 2;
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
              ctx.fillRect(0, 0, w, h);
            }
          } else if (background.type === "image") {
            const bgImg = new Image();
            bgImg.crossOrigin = "anonymous";
            bgImg.onload = () => {
              const scale = Math.max(w / bgImg.width, h / bgImg.height);
              const bgW = bgImg.width * scale;
              const bgH = bgImg.height * scale;
              const bgX = (w - bgW) / 2;
              const bgY = (h - bgH) / 2;
              ctx.drawImage(bgImg, bgX, bgY, bgW, bgH);
              drawForeground();
            };
            bgImg.onerror = drawForeground;
            bgImg.src = background.src;
            return;
          }

          drawForeground();

          function drawForeground() {
            const imgCanvas = document.createElement("canvas");
            imgCanvas.width = fgImg.naturalWidth;
            imgCanvas.height = fgImg.naturalHeight;
            const imgCtx = imgCanvas.getContext("2d")!;

            const br = options.brightness ?? 100;
            const ct = options.contrast ?? 100;
            const st = options.saturation ?? 100;
            const blur = options.edgeBlur ?? 0;

            imgCtx.filter = `brightness(${br}%) contrast(${ct}%) saturate(${st}%)`;
            imgCtx.drawImage(fgImg, 0, 0);

            if (blur > 0) {
              imgCtx.filter = `blur(${blur}px)`;
              imgCtx.globalCompositeOperation = "source-in";
              imgCtx.drawImage(imgCanvas, 0, 0);
              imgCtx.globalCompositeOperation = "source-over";
              imgCtx.filter = "none";
              imgCtx.drawImage(imgCanvas, 0, 0);
            }

            ctx.drawImage(imgCanvas, 0, 0, w, h);
            resolve({
              dataUrl: canvas.toDataURL("image/png"),
              width: w,
              height: h,
            });
          }
        };
        fgImg.onerror = () => reject(new Error("Failed to load foreground image"));
        fgImg.src = foregroundUrl;
      });
    },
    [getCanvas]
  );

  return { renderComposite };
}
