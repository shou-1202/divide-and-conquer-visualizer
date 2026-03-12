import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Play, Pause, RotateCcw, Info, Terminal, Activity } from 'lucide-react';
import Markdown from 'react-markdown';
import { Step, AlgorithmData } from '../types';

interface VisualizerFrameProps {
  algorithm: AlgorithmData;
  steps: Step[];
  currentStep: number;
  onStepChange: (step: number) => void;
  onReset: () => void;
  children: React.ReactNode;
}

export const VisualizerFrame: React.FC<VisualizerFrameProps> = ({
  algorithm,
  steps,
  currentStep,
  onStepChange,
  onReset,
  children,
}) => {
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [showInfo, setShowInfo] = React.useState(false);

  React.useEffect(() => {
    let interval: any;
    if (isPlaying && currentStep < steps.length - 1) {
      interval = setInterval(() => {
        onStepChange(currentStep + 1);
      }, 1000);
    } else if (currentStep === steps.length - 1) {
      setIsPlaying(false);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentStep, steps.length, onStepChange]);

  const progress = (currentStep / (steps.length - 1)) * 100;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
      {/* Visualization Area */}
      <div className="lg:col-span-8 flex flex-col gap-8">
        <div className="flex-1 bg-white border-4 border-black relative overflow-hidden swiss-dots min-h-[500px] flex items-center justify-center p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="w-full h-full flex items-center justify-center"
            >
              {children}
            </motion.div>
          </AnimatePresence>

          {/* Step Indicator Overlay */}
          <div className="absolute top-0 left-0 bg-black text-white px-4 py-2 text-xs font-black tracking-widest uppercase">
            STEP {currentStep + 1} / {steps.length}
          </div>
          
          <div className="absolute top-0 right-0 bg-swiss-accent text-white px-4 py-2 text-xs font-black tracking-widest uppercase">
            {steps[currentStep]?.phase || 'IDLE'}
          </div>
        </div>

        {/* Controls */}
        <div className="bg-black text-white p-8 flex flex-col md:flex-row items-center justify-between gap-8 border-4 border-black">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => onStepChange(Math.max(0, currentStep - 1))}
              className="p-4 hover:bg-swiss-accent transition-colors border-2 border-white/20"
              disabled={currentStep === 0}
            >
              <ChevronLeft size={24} />
            </button>
            
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-4 bg-white text-black hover:bg-swiss-accent hover:text-white transition-all duration-150 border-2 border-white/20"
            >
              {isPlaying ? <Pause size={24} /> : <Play size={24} />}
            </button>

            <button 
              onClick={() => onStepChange(Math.min(steps.length - 1, currentStep + 1))}
              className="p-4 hover:bg-swiss-accent transition-colors border-2 border-white/20"
              disabled={currentStep === steps.length - 1}
            >
              <ChevronRight size={24} />
            </button>

            <button 
              onClick={onReset}
              className="p-4 hover:bg-swiss-accent transition-colors border-2 border-white/20"
            >
              <RotateCcw size={24} />
            </button>
          </div>

          <div className="flex-1 px-8">
            <div className="h-2 bg-white/20 w-full relative">
              <motion.div 
                className="absolute top-0 left-0 h-full bg-swiss-accent"
                animate={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-4 text-xs font-bold tracking-widest uppercase opacity-70">
              {steps[currentStep]?.description || 'Initializing algorithm...'}
            </p>
          </div>
        </div>
      </div>

      {/* Info & Complexity Panel */}
      <div className="lg:col-span-4 flex flex-col gap-8">
        {/* Complexity Card */}
        <div className="bg-white border-4 border-black p-8 flex flex-col gap-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Activity size={80} />
          </div>
          
          <h3 className="text-2xl font-black tracking-tighter uppercase flex items-center gap-2">
            <Terminal size={20} className="text-swiss-accent" />
            COMPLEXITY
          </h3>

          <div className="space-y-4">
            <div className="flex justify-between items-end border-b-2 border-black pb-2">
              <span className="text-[10px] font-black tracking-widest uppercase opacity-50">Recurrence</span>
              <span className="font-mono font-bold text-swiss-accent">{algorithm.complexity.recurrence}</span>
            </div>
            <div className="flex justify-between items-end border-b-2 border-black pb-2">
              <span className="text-[10px] font-black tracking-widest uppercase opacity-50">Best Case</span>
              <span className="font-mono font-bold">{algorithm.complexity.best}</span>
            </div>
            <div className="flex justify-between items-end border-b-2 border-black pb-2">
              <span className="text-[10px] font-black tracking-widest uppercase opacity-50">Average Case</span>
              <span className="font-mono font-bold">{algorithm.complexity.average}</span>
            </div>
            <div className="flex justify-between items-end border-b-2 border-black pb-2">
              <span className="text-[10px] font-black tracking-widest uppercase opacity-50">Worst Case</span>
              <span className="font-mono font-bold">{algorithm.complexity.worst}</span>
            </div>
            <div className="flex justify-between items-end border-b-2 border-black pb-2">
              <span className="text-[10px] font-black tracking-widest uppercase opacity-50">Space Complexity</span>
              <span className="font-mono font-bold">{algorithm.complexity.space}</span>
            </div>
          </div>
        </div>

        {/* Explanation Card */}
        <div className="bg-swiss-muted border-4 border-black p-8 flex-1 flex flex-col gap-6 relative swiss-diagonal">
          <h3 className="text-2xl font-black tracking-tighter uppercase flex items-center gap-2">
            <Info size={20} className="text-swiss-accent" />
            METHODOLOGY
          </h3>
          
          <div className="prose prose-sm prose-invert max-w-none text-black font-medium leading-relaxed">
            <Markdown>{algorithm.explanation}</Markdown>
          </div>
        </div>
      </div>
    </div>
  );
};
