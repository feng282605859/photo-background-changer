import { useCallback, useRef } from "react";
import { removeBackground } from "@imgly/background-removal";

interface RemovalOptions {
  onProgress?: (progress: number) => void;
  onSuccess?: (url: string) => void;
  onError?: (err: Error) => void;
}

export function useBackgroundRemoval() {
  const abortRef = useRef(false);

  const process = useCallback(
    async (imageUrl: string, options: RemovalOptions) => {
      abortRef.current = false;
      try {
        const blob = await removeBackground(imageUrl, {
          progress: (key, current, total) => {
            if (abortRef.current) return;
            const ratio = current / total;
            let mapped = 0;
            if (key === "fetch") mapped = ratio * 30;
            else if (key === "compute") mapped = 30 + ratio * 60;
            else mapped = 90 + ratio * 10;
            options.onProgress?.(Math.min(100, Math.round(mapped)));
          },
          output: {
            format: "image/png",
            quality: 0.9,
          },
        });
        if (abortRef.current) return;
        const url = URL.createObjectURL(blob);
        options.onSuccess?.(url);
      } catch (err) {
        if (!abortRef.current) {
          options.onError?.(err instanceof Error ? err : new Error(String(err)));
        }
      }
    },
    []
  );

  const abort = useCallback(() => {
    abortRef.current = true;
  }, []);

  return { process, abort };
}
