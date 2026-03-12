import React from 'react';
import { motion } from 'motion/react';
import { Send, RefreshCw, AlertCircle } from 'lucide-react';
import { AlgorithmType } from '../types';

interface DataInputProps {
  algorithmType: AlgorithmType;
  onUpdate: (data: any) => void;
}

export const DataInput: React.FC<DataInputProps> = ({ algorithmType, onUpdate }) => {
  const [inputValue, setInputValue] = React.useState('');
  const [error, setError] = React.useState<string | null>(null);

  const getPlaceholder = () => {
    switch (algorithmType) {
      case AlgorithmType.MERGE_SORT:
      case AlgorithmType.QUICK_SORT:
      case AlgorithmType.MIN_MAX_FINDING:
      case AlgorithmType.LARGEST_SUBARRAY_SUM:
        return 'Enter numbers separated by commas (e.g., 10, 5, 20, 15)';
      case AlgorithmType.MATRIX_MULTIPLICATION:
      case AlgorithmType.STRASSENS_MULTIPLICATION:
        return 'Enter matrix size (power of 2, e.g., 4, 8, 16)';
      case AlgorithmType.CLOSEST_PAIR_OF_POINTS:
      case AlgorithmType.CONVEX_HULL:
        return 'Enter points as x,y pairs (e.g., 10,20; 30,40; 50,10)';
      default:
        return 'Enter data...';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      let data: any;
      if (
        algorithmType === AlgorithmType.MERGE_SORT ||
        algorithmType === AlgorithmType.QUICK_SORT ||
        algorithmType === AlgorithmType.MIN_MAX_FINDING ||
        algorithmType === AlgorithmType.LARGEST_SUBARRAY_SUM
      ) {
        data = inputValue.split(',').map(n => {
          const num = parseInt(n.trim());
          if (isNaN(num)) throw new Error('Invalid number format');
          return num;
        });
        if (data.length < 2) throw new Error('Please enter at least 2 numbers');
      } else if (
        algorithmType === AlgorithmType.MATRIX_MULTIPLICATION ||
        algorithmType === AlgorithmType.STRASSENS_MULTIPLICATION
      ) {
        data = parseInt(inputValue.trim());
        if (isNaN(data) || data <= 0 || (data & (data - 1)) !== 0) {
          throw new Error('Size must be a power of 2 (2, 4, 8, 16...)');
        }
      } else if (
        algorithmType === AlgorithmType.CLOSEST_PAIR_OF_POINTS ||
        algorithmType === AlgorithmType.CONVEX_HULL
      ) {
        data = inputValue.split(';').map(pair => {
          const [x, y] = pair.split(',').map(n => parseInt(n.trim()));
          if (isNaN(x) || isNaN(y)) throw new Error('Invalid coordinate format');
          return { x, y };
        });
        if (data.length < 2) throw new Error('Please enter at least 2 points');
      }

      onUpdate(data);
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="bg-white border-4 border-black p-8 mb-8 relative overflow-hidden">
      <div className="absolute top-0 left-0 bg-black text-white px-4 py-1 text-[10px] font-black tracking-widest uppercase">
        INPUT SYSTEM 02
      </div>
      
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-4">
        <label className="text-xs font-black tracking-widest uppercase opacity-50">
          CONFIGURE DATA SET
        </label>
        
        <div className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={getPlaceholder()}
            className="flex-1 h-16 border-4 border-black px-6 font-mono font-bold focus:outline-none focus:border-swiss-accent transition-colors"
          />
          <button type="submit" className="swiss-button min-w-[200px]">
            <Send size={20} className="mr-2" />
            UPDATE DATA
          </button>
        </div>

        {error && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 text-swiss-accent font-bold text-xs uppercase tracking-tight"
          >
            <AlertCircle size={16} />
            {error}
          </motion.div>
        )}

        <div className="flex items-center gap-4 mt-2">
          <span className="text-[10px] font-bold uppercase tracking-widest opacity-30">
            * LEAVE EMPTY TO USE DEFAULT DATA SET
          </span>
        </div>
      </form>
    </div>
  );
};
