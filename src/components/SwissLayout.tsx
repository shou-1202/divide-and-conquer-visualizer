import React from 'react';
import { motion } from 'motion/react';
import { Menu, X, ChevronRight, Activity, Cpu, Layers, Maximize, Minimize, Target, Compass } from 'lucide-react';
import { AlgorithmType } from '../types';

interface SwissLayoutProps {
  children: React.ReactNode;
  activeAlgorithm: AlgorithmType;
  onSelectAlgorithm: (type: AlgorithmType) => void;
}

const algorithms = [
  { id: AlgorithmType.MERGE_SORT, name: 'MERGE SORT', icon: Layers, number: '01' },
  { id: AlgorithmType.QUICK_SORT, name: 'QUICK SORT', icon: Activity, number: '02' },
  { id: AlgorithmType.MATRIX_MULTIPLICATION, name: 'MATRIX MULTIPLICATION', icon: Cpu, number: '03' },
  { id: AlgorithmType.STRASSENS_MULTIPLICATION, name: 'STRASSENS MULTIPLICATION', icon: Cpu, number: '04' },
  { id: AlgorithmType.MIN_MAX_FINDING, name: 'MIN MAX FINDING', icon: Maximize, number: '05' },
  { id: AlgorithmType.LARGEST_SUBARRAY_SUM, name: 'LARGEST SUBARRAY SUM', icon: Minimize, number: '06' },
  { id: AlgorithmType.CLOSEST_PAIR_OF_POINTS, name: 'CLOSEST PAIR', icon: Target, number: '07' },
  { id: AlgorithmType.CONVEX_HULL, name: 'CONVEX HULL', icon: Compass, number: '08' },
];

export const SwissLayout: React.FC<SwissLayoutProps> = ({ children, activeAlgorithm, onSelectAlgorithm }) => {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);

  return (
    <div className="min-h-screen flex flex-col md:flex-row swiss-noise relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 swiss-grid-pattern pointer-events-none z-0" />

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: isSidebarOpen ? '320px' : '0px' }}
        className="relative z-20 bg-white border-r-4 border-black flex flex-col h-screen overflow-hidden"
      >
        <div className="p-8 border-b-4 border-black flex items-center justify-between bg-black text-white">
          <span className="font-black text-2xl tracking-tighter">ALGORITHMS</span>
          <button onClick={() => setIsSidebarOpen(false)} className="md:hidden">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto swiss-dots">
          {algorithms.map((algo) => (
            <button
              key={algo.id}
              onClick={() => onSelectAlgorithm(algo.id)}
              className={`w-full p-6 text-left border-b-4 border-black flex items-center group transition-all duration-150 ${
                activeAlgorithm === algo.id ? 'bg-swiss-accent text-white' : 'hover:bg-black hover:text-white'
              }`}
            >
              <span className={`text-xs font-bold mr-4 ${activeAlgorithm === algo.id ? 'text-white' : 'text-swiss-accent'}`}>
                {algo.number}.
              </span>
              <span className="font-bold tracking-tight flex-1">{algo.name}</span>
              <algo.icon size={20} className="opacity-50 group-hover:opacity-100" />
            </button>
          ))}
        </div>

        <div className="p-8 border-t-4 border-black bg-swiss-muted">
          <p className="text-[10px] font-bold uppercase tracking-widest opacity-50">
            DIVIDE & CONQUER VISUALIZER
            <br />
            SWISS INTERNATIONAL STYLE v1.0
          </p>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative z-10 overflow-y-auto">
        <header className="p-8 md:p-12 border-b-4 border-black flex flex-col md:flex-row md:items-end justify-between gap-8 bg-white">
          <div className="flex-1">
            <div className="flex items-center gap-4 mb-4">
              <span className="bg-swiss-accent text-white px-3 py-1 text-xs font-black tracking-widest uppercase">
                SYSTEM 01
              </span>
              <span className="text-xs font-bold tracking-widest uppercase opacity-50">
                / ALGORITHM VISUALIZATION
              </span>
            </div>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.85] uppercase">
              {algorithms.find(a => a.id === activeAlgorithm)?.name.split(' ')[0]}
              <br />
              <span className="text-swiss-accent">
                {algorithms.find(a => a.id === activeAlgorithm)?.name.split(' ').slice(1).join(' ')}
              </span>
            </h1>
          </div>
          
          <div className="flex flex-col gap-4">
            {!isSidebarOpen && (
              <button 
                onClick={() => setIsSidebarOpen(true)}
                className="swiss-button-outline w-full md:w-auto"
              >
                <Menu size={20} className="mr-2" />
                MENU
              </button>
            )}
          </div>
        </header>

        <div className="flex-1 p-8 md:p-12">
          {children}
        </div>
      </main>
    </div>
  );
};
