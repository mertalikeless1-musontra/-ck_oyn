
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Screen } from '../types';
import Button from './Button';

const PRESET_COLORS = [
  '#ef4444', '#f97316', '#eab308', '#84cc16', '#22c55e', '#14b8a6', 
  '#0ea5e9', '#6366f1', '#a855f7', '#ec4899', '#78716c', '#000000',
];

const DrawingScreen: React.FC<{ setScreen: (screen: Screen) => void; }> = ({ setScreen }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);

  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState<string>('#000000');
  const [lineWidth, setLineWidth] = useState<number>(5);
  const [tool, setTool] = useState<'pen' | 'eraser'>('pen');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;
    
    // Set canvas size for high DPI displays
    const scale = window.devicePixelRatio;
    const { width, height } = canvas.getBoundingClientRect();
    canvas.width = width * scale;
    canvas.height = height * scale;
    context.scale(scale, scale);

    // Initial context settings
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.fillStyle = 'white';
    context.fillRect(0, 0, canvas.width, canvas.height);

    contextRef.current = context;
  }, []);

  useEffect(() => {
    if (contextRef.current) {
      contextRef.current.strokeStyle = color;
      contextRef.current.lineWidth = lineWidth;
      contextRef.current.globalCompositeOperation = tool === 'pen' ? 'source-over' : 'destination-out';
    }
  }, [color, lineWidth, tool]);

  const getCoords = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();

    if ('touches' in e.nativeEvent && e.nativeEvent.touches.length > 0) {
      return { x: e.nativeEvent.touches[0].clientX - rect.left, y: e.nativeEvent.touches[0].clientY - rect.top };
    }
    if ('offsetX' in e.nativeEvent) {
      return { x: e.nativeEvent.offsetX, y: e.nativeEvent.offsetY };
    }
    return null;
  };

  const startDrawing = useCallback((e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const coords = getCoords(e);
    if (!coords || !contextRef.current) return;
    contextRef.current.beginPath();
    contextRef.current.moveTo(coords.x, coords.y);
    setIsDrawing(true);
  }, []);

  const finishDrawing = useCallback(() => {
    if (!contextRef.current) return;
    contextRef.current.closePath();
    setIsDrawing(false);
  }, []);

  const draw = useCallback((e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const coords = getCoords(e);
    if (!coords || !contextRef.current) return;
    contextRef.current.lineTo(coords.x, coords.y);
    contextRef.current.stroke();
  }, [isDrawing]);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const context = contextRef.current;
    if (canvas && context) {
      context.fillStyle = 'white';
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.fillRect(0, 0, canvas.width, canvas.height);
    }
  };
  
  const downloadImage = () => {
    const canvas = canvasRef.current;
    if(!canvas) return;
    const image = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = image;
    link.download = 'cizimim.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleReturnHome = () => {
    setScreen(Screen.Home);
  };

  return (
    <div className="p-3 sm:p-4 bg-white/70 backdrop-blur-md rounded-3xl shadow-2xl border border-white/30 w-full flex flex-col gap-3 items-center">
      <h2 className="text-4xl font-bold text-center text-purple-600 font-fredoka">Hayalindeki Resmi Çiz!</h2>
      
      <div className="w-full bg-slate-100 rounded-2xl p-2 flex flex-col gap-2">
        {/* Top Toolbar */}
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4">
            <div className="flex items-center gap-2">
                <input type="color" value={color} onChange={e => setColor(e.target.value)} className="w-10 h-10 rounded-full cursor-pointer border-2 border-slate-300" title="Renk Seçici"/>
                <input type="text" value={color} onChange={e => setColor(e.target.value)} className="w-24 p-1 rounded-lg border-2 border-slate-300 font-mono text-sm" />
            </div>
            <div className="flex items-center gap-2">
                 <span className="text-sm font-bold">Boyut:</span>
                 <input type="range" min="1" max="50" value={lineWidth} onChange={e => setLineWidth(Number(e.target.value))} className="w-24 cursor-pointer" />
                 <div className="w-8 h-8 bg-white rounded-full flex justify-center items-center"><div className="bg-black rounded-full" style={{width: `${lineWidth}px`, height: `${lineWidth}px`}}></div></div>
            </div>
        </div>
        {/* Preset Colors */}
        <div className="w-full flex flex-wrap justify-center gap-1">
            {PRESET_COLORS.map(preset => (
                <div key={preset} onClick={() => setColor(preset)} className={`w-7 h-7 rounded-full cursor-pointer border-2 transition-transform duration-150 ${color === preset ? 'border-sky-400 scale-110' : 'border-white'}`} style={{ backgroundColor: preset }} />
            ))}
        </div>
      </div>
      
      <canvas
        ref={canvasRef}
        onMouseDown={startDrawing}
        onMouseUp={finishDrawing}
        onMouseOut={finishDrawing}
        onMouseMove={draw}
        onTouchStart={startDrawing}
        onTouchEnd={finishDrawing}
        onTouchMove={draw}
        className="w-full bg-white rounded-2xl shadow-inner border-2 border-gray-200 aspect-square cursor-crosshair"
      />
      
      <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-2 text-sm">
        <Button onClick={() => setTool('pen')} variant={tool === 'pen' ? 'primary' : 'secondary'}>Fırça 🖌️</Button>
        <Button onClick={() => setTool('eraser')} variant={tool === 'eraser' ? 'primary' : 'secondary'}>Silgi 🧼</Button>
        <Button onClick={clearCanvas} variant="secondary">Temizle 🎨</Button>
        <Button onClick={downloadImage} variant="secondary">İndir 💾</Button>
      </div>
      <Button variant="special" onClick={handleReturnHome} className="w-full mt-2">Ana Menü</Button>
    </div>
  );
};

export default DrawingScreen;