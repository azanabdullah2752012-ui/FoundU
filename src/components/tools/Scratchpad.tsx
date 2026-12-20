import React, { useRef, useState, useEffect } from 'react';
import { Edit2, Eraser, RotateCcw, X, Palette } from 'lucide-react';
import { sound } from '../../utils/sound';

type Tool = 'pen' | 'highlighter' | 'eraser';

interface ScratchpadProps {
  isOpen: boolean;
  onToggle: () => void;
}

const COLORS = [
  { id: 'dark', hex: '#0F2417', label: 'Dark Pine' },
  { id: 'green', hex: '#005b32', label: 'Emerald' },
  { id: 'blue', hex: '#2563EB', label: 'Royal Blue' },
  { id: 'coral', hex: '#E76F51', label: 'Coral' },
  { id: 'amber', hex: '#E9A03F', label: 'Golden' },
];

export const Scratchpad: React.FC<ScratchpadProps> = ({ isOpen, onToggle }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [activeTool, setActiveTool] = useState<Tool>('pen');
  const [activeColor, setActiveColor] = useState<string>('#005b32');
  const [isDrawing, setIsDrawing] = useState<boolean>(false);
  const [hasDrawn, setHasDrawn] = useState<boolean>(false);

  // Resize canvas to match screen size with high-DPI scaling
  const resizeCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Save existing drawing data before resize if possible
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = canvas.width;
    tempCanvas.height = canvas.height;
    const tempCtx = tempCanvas.getContext('2d');
    if (tempCtx) {
      tempCtx.drawImage(canvas, 0, 0);
    }

    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;

    ctx.scale(dpr, dpr);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Restore previous drawing
    if (tempCtx) {
      ctx.drawImage(tempCanvas, 0, 0, window.innerWidth, window.innerHeight);
    }
  };

  useEffect(() => {
    if (!isOpen) return;

    resizeCanvas();
    const handleResize = () => resizeCanvas();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onToggle();
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onToggle]);

  const startDrawing = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.beginPath();
    ctx.moveTo(x, y);
    setIsDrawing(true);
    setHasDrawn(true);
  };

  const draw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (activeTool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineWidth = 28;
    } else if (activeTool === 'highlighter') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = `${activeColor}40`; // 25% opacity for highlighter
      ctx.lineWidth = 22;
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = activeColor;
      ctx.lineWidth = 3.5;
    }

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const handleClear = () => {
    sound.playClick(260);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasDrawn(false);
  };

  return (
    <>
      {/* 1. Floating Scratchpad Toggle Button (Bottom-Right) */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            sound.playClick(isOpen ? 280 : 380);
            onToggle();
          }}
          className={`flex items-center gap-2 px-4 py-3 rounded-2xl shadow-lg border transition-all cursor-pointer font-bold text-xs ${
            isOpen
              ? 'bg-[#005b32] text-white border-[#005b32] ring-4 ring-[#005b32]/20 scale-105'
              : 'bg-white text-[#0F2417] border-[#D8E6D7] hover:border-[#005b32] hover:bg-[#FAFBF9]'
          }`}
          title="Toggle Khan Scratchpad Canvas"
        >
          <Edit2 className="w-4 h-4 text-[#248b46]" />
          <span>{isOpen ? 'Close Scratchpad' : 'Scratchpad'}</span>
          {hasDrawn && !isOpen && (
            <span className="w-2 h-2 rounded-full bg-[#E76F51] animate-ping" />
          )}
        </button>
      </div>

      {/* 2. Full-Screen Canvas Overlay & Floating Toolbar */}
      {isOpen && (
        <div className="fixed inset-0 z-40 pointer-events-none">
          {/* Drawing Canvas */}
          <canvas
            ref={canvasRef}
            onPointerDown={startDrawing}
            onPointerMove={draw}
            onPointerUp={stopDrawing}
            onPointerLeave={stopDrawing}
            className="w-full h-full cursor-crosshair pointer-events-auto bg-transparent touch-none"
            aria-label="Scratchpad drawing canvas"
            role="application"
          />

          {/* Floating Blackboard Controls Toolbar */}
          <div className="absolute top-20 right-6 pointer-events-auto bg-white/95 backdrop-blur-md border border-[#D8E6D7] p-3 rounded-3xl shadow-xl space-y-3 flex flex-col items-center animate-fadeIn">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#6B8B74]">
              Scratchpad
            </span>

            {/* Tool Selection */}
            <div className="flex flex-col gap-1.5 p-1 bg-[#F4F7F4] rounded-2xl border border-[#D8E6D7]">
              <button
                type="button"
                onClick={() => {
                  sound.playClick(320);
                  setActiveTool('pen');
                }}
                className={`p-2 rounded-xl transition-all cursor-pointer ${
                  activeTool === 'pen'
                    ? 'bg-[#005b32] text-white shadow-xs'
                    : 'text-[#3D5947] hover:text-[#0F2417]'
                }`}
                title="Pen Tool (Fine lines)"
                aria-label="Pen tool"
              >
                <Edit2 className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  sound.playClick(340);
                  setActiveTool('highlighter');
                }}
                className={`p-2 rounded-xl transition-all cursor-pointer ${
                  activeTool === 'highlighter'
                    ? 'bg-[#005b32] text-white shadow-xs'
                    : 'text-[#3D5947] hover:text-[#0F2417]'
                }`}
                title="Highlighter (Semi-transparent)"
                aria-label="Highlighter tool"
              >
                <Palette className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  sound.playClick(300);
                  setActiveTool('eraser');
                }}
                className={`p-2 rounded-xl transition-all cursor-pointer ${
                  activeTool === 'eraser'
                    ? 'bg-[#005b32] text-white shadow-xs'
                    : 'text-[#3D5947] hover:text-[#0F2417]'
                }`}
                title="Eraser"
                aria-label="Eraser tool"
              >
                <Eraser className="w-4 h-4" />
              </button>
            </div>

            {/* Color Palette */}
            {activeTool !== 'eraser' && (
              <div className="flex flex-col gap-1.5 p-1 bg-[#F4F7F4] rounded-2xl border border-[#D8E6D7]">
                {COLORS.map((col) => (
                  <button
                    key={col.id}
                    type="button"
                    onClick={() => {
                      sound.playSnap();
                      setActiveColor(col.hex);
                    }}
                    className={`w-6 h-6 rounded-full border-2 transition-transform cursor-pointer ${
                      activeColor === col.hex ? 'scale-125 border-black shadow-xs' : 'border-white'
                    }`}
                    style={{ backgroundColor: col.hex }}
                    title={col.label}
                    aria-label={`Choose ${col.label}`}
                    aria-pressed={activeColor === col.hex}
                  />
                ))}
              </div>
            )}

            {/* Clear All */}
            <button
              type="button"
              onClick={handleClear}
              className="p-2 rounded-xl border border-[#D8E6D7] text-[#6B8B74] hover:text-[#DC2626] hover:bg-[#FEE2E2] transition-colors cursor-pointer"
              title="Clear Canvas"
              aria-label="Clear scratchpad"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            {/* Close */}
            <button
              type="button"
              onClick={onToggle}
              className="p-2 rounded-xl bg-[#EDF3ED] text-[#3D5947] hover:text-[#0F2417] transition-colors cursor-pointer"
              title="Close Scratchpad"
              aria-label="Close scratchpad"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};
