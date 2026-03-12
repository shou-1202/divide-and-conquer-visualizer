import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SwissLayout } from './components/SwissLayout';
import { VisualizerFrame } from './components/VisualizerFrame';
import { DataInput } from './components/DataInput';
import { AlgorithmType, Step } from './types';
import { 
  ALGORITHM_INFO, 
  generateMergeSortSteps, 
  generateQuickSortSteps, 
  generateMinMaxSteps,
  generateLargestSubarraySumSteps,
  generateMatrixSteps,
  generateClosestPairSteps,
  generateConvexHullSteps
} from './algorithms';

const INITIAL_ARRAY = [64, 34, 25, 12, 22, 11, 90, 45, 78, 56];
const INITIAL_POINTS = [
  { x: 10, y: 20 }, { x: 30, y: 40 }, { x: 50, y: 10 }, { x: 70, y: 80 },
  { x: 90, y: 30 }, { x: 20, y: 90 }, { x: 40, y: 60 }, { x: 60, y: 50 }
];

export default function App() {
  const [activeAlgorithm, setActiveAlgorithm] = React.useState<AlgorithmType>(AlgorithmType.MERGE_SORT);
  const [currentStep, setCurrentStep] = React.useState(0);
  const [steps, setSteps] = React.useState<Step[]>([]);
  
  // User data state
  const [userArray, setUserArray] = React.useState<number[]>(INITIAL_ARRAY);
  const [userPoints, setUserPoints] = React.useState<{x: number, y: number}[]>(INITIAL_POINTS);
  const [matrixSize, setMatrixSize] = React.useState<number>(8);

  React.useEffect(() => {
    let newSteps: Step[] = [];
    switch (activeAlgorithm) {
      case AlgorithmType.MERGE_SORT:
        newSteps = generateMergeSortSteps(userArray);
        break;
      case AlgorithmType.QUICK_SORT:
        newSteps = generateQuickSortSteps(userArray);
        break;
      case AlgorithmType.MIN_MAX_FINDING:
        newSteps = generateMinMaxSteps(userArray);
        break;
      case AlgorithmType.LARGEST_SUBARRAY_SUM:
        newSteps = generateLargestSubarraySumSteps(userArray);
        break;
      case AlgorithmType.MATRIX_MULTIPLICATION:
      case AlgorithmType.STRASSENS_MULTIPLICATION:
        newSteps = generateMatrixSteps(matrixSize);
        break;
      case AlgorithmType.CLOSEST_PAIR_OF_POINTS:
        newSteps = generateClosestPairSteps(userPoints);
        break;
      case AlgorithmType.CONVEX_HULL:
        newSteps = generateConvexHullSteps(userPoints);
        break;
      default:
        newSteps = [{
          description: 'Visualization for this algorithm is coming soon.',
          phase: 'DIVIDE',
          state: userArray,
        }];
    }
    setSteps(newSteps);
    setCurrentStep(0);
  }, [activeAlgorithm, userArray, userPoints, matrixSize]);

  const handleReset = () => {
    setCurrentStep(0);
  };

  const handleDataUpdate = (data: any) => {
    if (Array.isArray(data)) {
      if (typeof data[0] === 'number') {
        setUserArray(data);
      } else {
        setUserPoints(data);
      }
    } else if (typeof data === 'number') {
      setMatrixSize(data);
    }
  };

  const renderVisualization = () => {
    const step = steps[currentStep];
    if (!step) return null;

    // Array-based visualizations
    if (
      activeAlgorithm === AlgorithmType.MERGE_SORT || 
      activeAlgorithm === AlgorithmType.QUICK_SORT ||
      activeAlgorithm === AlgorithmType.MIN_MAX_FINDING ||
      activeAlgorithm === AlgorithmType.LARGEST_SUBARRAY_SUM
    ) {
      const array = Array.isArray(step.state) ? step.state : (step.state.array || userArray);
      const maxVal = Math.max(...userArray);

      return (
        <div className="flex items-end justify-center gap-2 h-64 w-full px-4">
          {array.map((val: number, idx: number) => {
            const isActive = step.activeRange && idx >= step.activeRange[0] && idx <= step.activeRange[1];
            const isHighlighted = step.highlightIndices?.includes(idx);
            
            return (
              <motion.div
                key={idx}
                layout
                className={`w-12 border-2 border-black relative flex items-center justify-center transition-all duration-150 ${
                  isHighlighted ? 'bg-swiss-accent text-white' : 
                  isActive ? 'bg-black text-white' : 
                  'bg-swiss-muted text-black'
                }`}
                style={{ height: `${(val / maxVal) * 100}%` }}
              >
                <span className="absolute -top-8 text-xs font-black font-mono">{val}</span>
                {isHighlighted && (
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -bottom-10 text-[10px] font-black text-swiss-accent whitespace-nowrap"
                  >
                    ACTIVE
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>
      );
    }

    // Matrix-based visualizations
    if (activeAlgorithm === AlgorithmType.MATRIX_MULTIPLICATION || activeAlgorithm === AlgorithmType.STRASSENS_MULTIPLICATION) {
      const { size, row, col } = step.state;
      return (
        <div className="relative w-64 h-64 border-4 border-black swiss-grid-pattern">
          <motion.div
            layout
            className="absolute border-4 border-swiss-accent bg-swiss-accent/10"
            style={{
              width: `${(size / matrixSize) * 100}%`,
              height: `${(size / matrixSize) * 100}%`,
              left: `${(col / matrixSize) * 100}%`,
              top: `${(row / matrixSize) * 100}%`,
            }}
          >
            <div className="p-2 text-[10px] font-black uppercase text-swiss-accent">
              SUBMATRIX {size}x{size}
            </div>
          </motion.div>
        </div>
      );
    }

    // Point-based visualizations
    if (activeAlgorithm === AlgorithmType.CLOSEST_PAIR_OF_POINTS || activeAlgorithm === AlgorithmType.CONVEX_HULL) {
      const points = Array.isArray(step.state) ? step.state : userPoints;
      return (
        <div className="relative w-full h-80 border-4 border-black bg-white swiss-dots">
          {points.map((p: any, idx: number) => {
            const isActive = step.activeRange && idx >= step.activeRange[0] && idx <= step.activeRange[1];
            const isHighlighted = step.highlightIndices?.includes(idx);
            return (
              <motion.div
                key={idx}
                className={`absolute w-4 h-4 border-2 border-black ${
                  isHighlighted ? 'bg-swiss-accent' : isActive ? 'bg-black' : 'bg-swiss-muted'
                }`}
                style={{ left: `${p.x}%`, top: `${p.y}%`, transform: 'translate(-50%, -50%)' }}
              />
            );
          })}
          {step.highlightIndices && step.highlightIndices.length > 0 && (
            <div 
              className="absolute top-0 bottom-0 w-1 bg-swiss-accent border-l-2 border-r-2 border-black"
              style={{ left: `${points[step.highlightIndices[0]].x}%` }}
            />
          )}
        </div>
      );
    }

    return null;
  };

  return (
    <SwissLayout 
      activeAlgorithm={activeAlgorithm} 
      onSelectAlgorithm={setActiveAlgorithm}
    >
      <DataInput 
        algorithmType={activeAlgorithm} 
        onUpdate={handleDataUpdate} 
      />

      <VisualizerFrame
        algorithm={ALGORITHM_INFO[activeAlgorithm]}
        steps={steps}
        currentStep={currentStep}
        onStepChange={setCurrentStep}
        onReset={handleReset}
      >
        {renderVisualization()}
      </VisualizerFrame>

      {/* Footer Stats */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-8 border-4 border-black bg-black text-white group hover:bg-swiss-accent transition-all duration-150">
          <span className="text-[10px] font-black tracking-widest uppercase opacity-50 block mb-2">Efficiency</span>
          <span className="text-4xl font-black tracking-tighter uppercase">98.2%</span>
          <div className="mt-4 h-1 bg-white/20 w-full">
            <div className="h-full bg-white w-[98.2%]" />
          </div>
        </div>
        <div className="p-8 border-4 border-black bg-white group hover:bg-black hover:text-white transition-all duration-150">
          <span className="text-[10px] font-black tracking-widest uppercase opacity-50 block mb-2">Memory Usage</span>
          <span className="text-4xl font-black tracking-tighter uppercase">Low</span>
          <div className="mt-4 flex gap-1">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className={`h-4 w-2 border-2 border-black ${i <= 2 ? 'bg-black group-hover:bg-white' : ''}`} />
            ))}
          </div>
        </div>
        <div className="p-8 border-4 border-black bg-swiss-muted group hover:bg-swiss-accent hover:text-white transition-all duration-150">
          <span className="text-[10px] font-black tracking-widest uppercase opacity-50 block mb-2">Stability</span>
          <span className="text-4xl font-black tracking-tighter uppercase">High</span>
          <div className="mt-4 flex items-center gap-2">
            <div className="w-3 h-3 bg-swiss-accent group-hover:bg-white animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-widest">System Stable</span>
          </div>
        </div>
      </div>
    </SwissLayout>
  );
}
