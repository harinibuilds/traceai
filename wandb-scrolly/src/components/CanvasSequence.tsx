"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionValueEvent, MotionValue } from "framer-motion";

interface CanvasSequenceProps {
  progress: MotionValue<number>;
  frameCount: number;
  imagePathPrefix: string;
  imageExt?: string;
}

export function CanvasSequence({
  progress,
  frameCount,
  imagePathPrefix,
  imageExt = "jpg",
}: CanvasSequenceProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);

  // Preload images
  useEffect(() => {
    let loadedCount = 0;
    const loadedImages: HTMLImageElement[] = [];

    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      // Format number to 3 digits (e.g. 001)
      const numStr = i.toString().padStart(3, "0");
      img.src = `${imagePathPrefix}${numStr}.${imageExt}`;

      const handleLoadComplete = () => {
        loadedCount++;
        if (loadedCount === frameCount) {
          setImages(loadedImages);
          setImagesLoaded(true);
        }
      };

      img.onload = handleLoadComplete;
      img.onerror = () => {
        console.error(`Failed to load sequence image: ${img.src}`);
        handleLoadComplete();
      };
      
      loadedImages.push(img);
    }
  }, [frameCount, imagePathPrefix, imageExt]);

  // Initial render of first frame once loaded
  useEffect(() => {
    if (imagesLoaded && canvasRef.current && images.length > 0) {
      renderFrame(0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [imagesLoaded]);

  // Update frame based on scroll progress
  useMotionValueEvent(progress, "change", (latest) => {
    if (!imagesLoaded) return;
    
    // Calculate current frame index based on progress (0 to 1)
    const frameIndex = Math.min(
      frameCount - 1,
      Math.max(0, Math.floor(latest * frameCount))
    );
    
    renderFrame(frameIndex);
  });

  const renderFrame = (index: number) => {
    if (!canvasRef.current || !images[index]) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = images[index];
    
    // Set canvas dimensions to match window or container
    // Using fixed dimensions to match the source images for optimal performance,
    // then scaling via CSS
    canvas.width = img.width;
    canvas.height = img.height;
    
    // Draw the image filling the canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  };

  return (
    <div className="w-full h-full flex items-center justify-center bg-background">
      <canvas
        ref={canvasRef}
        className="max-w-full max-h-full object-contain"
        style={{
          width: "100%",
          height: "100vh",
        }}
      />
      {!imagesLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-background text-foreground-muted z-50">
          <p className="font-mono text-sm tracking-widest uppercase animate-pulse">
            [ LOADING EXPERIMENT RUNS... ]
          </p>
        </div>
      )}
    </div>
  );
}
