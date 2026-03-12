export enum AlgorithmType {
  MERGE_SORT = 'MERGE_SORT',
  QUICK_SORT = 'QUICK_SORT',
  MATRIX_MULTIPLICATION = 'MATRIX_MULTIPLICATION',
  STRASSENS_MULTIPLICATION = 'STRASSENS_MULTIPLICATION',
  MIN_MAX_FINDING = 'MIN_MAX_FINDING',
  LARGEST_SUBARRAY_SUM = 'LARGEST_SUBARRAY_SUM',
  CLOSEST_PAIR_OF_POINTS = 'CLOSEST_PAIR_OF_POINTS',
  CONVEX_HULL = 'CONVEX_HULL',
}

export interface Step {
  description: string;
  phase: 'DIVIDE' | 'CONQUER' | 'COMBINE';
  state: any;
  highlightIndices?: number[];
  activeRange?: [number, number];
}

export interface AlgorithmData {
  id: AlgorithmType;
  name: string;
  number: string;
  complexity: {
    recurrence: string;
    best: string;
    average: string;
    worst: string;
    space: string;
  };
  explanation: string;
}
