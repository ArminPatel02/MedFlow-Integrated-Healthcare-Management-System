
import { useState, useRef, useEffect } from "react";

interface HandwritingCanvasProps {
  onSave?: (dataUrl: string) => void;
}

const HandwritingCanvas = ({ onSave }: HandwritingCanvasProps) => {
  const [isDrawing, setIsDrawing] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (canvasRef.current) {
      initializeCanvas(canvasRef.current);
    }
  }, []);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const context = canvas.getContext("2d");
    if (!context) return;
    
    setIsDrawing(true);
    
    if ('touches' in e) {
      e.preventDefault();
      const touch = e.touches[0];
      const rect = canvas.getBoundingClientRect();
      context.beginPath();
      context.moveTo(
        touch.clientX - rect.left,
        touch.clientY - rect.top
      );
    } else {
      context.beginPath();
      context.moveTo(
        e.nativeEvent.offsetX,
        e.nativeEvent.offsetY
      );
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const context = canvas.getContext("2d");
    if (!context) return;
    
    if ('touches' in e) {
      e.preventDefault();
      const touch = e.touches[0];
      const rect = canvas.getBoundingClientRect();
      context.lineTo(
        touch.clientX - rect.left,
        touch.clientY - rect.top
      );
    } else {
      context.lineTo(
        e.nativeEvent.offsetX,
        e.nativeEvent.offsetY
      );
    }
    
    context.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const context = canvas.getContext("2d");
    if (!context) return;
    
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);
  };

  const saveCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const dataUrl = canvas.toDataURL("image/png");
    if (onSave) {
      onSave(dataUrl);
    }
    return dataUrl;
  };

  const downloadCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const dataUrl = canvas.toDataURL("image/png");
    const link = document.createElement('a');
    link.download = 'prescription-handwritten.png';
    link.href = dataUrl;
    link.click();
  };

  const initializeCanvas = (canvas: HTMLCanvasElement) => {
    if (!canvas) return;
    
    const context = canvas.getContext("2d");
    if (!context) return;
    
    context.lineWidth = 2;
    context.lineCap = "round";
    context.strokeStyle = "#000000";
    context.lineJoin = "round";
    
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
    
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);
  };

  return {
    canvasRef,
    clearCanvas,
    saveCanvas,
    downloadCanvas,
    canvasElement: (
      <div className="border rounded-lg overflow-hidden bg-white">
        <canvas 
          ref={canvasRef}
          className="touch-none w-full h-72 cursor-crosshair"
          style={{ touchAction: 'none' }}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseOut={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
        />
      </div>
    )
  };
};

export default HandwritingCanvas;
